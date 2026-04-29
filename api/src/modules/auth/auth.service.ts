import { HttpException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { User } from '../../common/entities/user.entity';
import * as admin from 'firebase-admin';
import { FirebaseAdminService } from './firebase-admin.service';

export interface TokenPayload {
  sub: string;
  email?: string;
  role: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: Pick<User, 'id' | 'email' | 'phone' | 'fullName' | 'avatarUrl' | 'role'>;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    private readonly firebaseAdmin: FirebaseAdminService,
  ) {}

  async loginWithFirebaseIdToken(idToken: string): Promise<AuthResponse> {
    let decoded: admin.auth.DecodedIdToken;
    try {
      decoded = await this.firebaseAdmin.verifyIdToken(idToken);
    } catch (e) {
      if (e instanceof HttpException) throw e;
      throw new UnauthorizedException('Invalid or expired Firebase ID token');
    }
    const firebaseUid = decoded.uid;
    const email = decoded.email ?? null;
    const fullName = decoded.name ?? null;
    const avatarUrl = decoded.picture ?? null;
    const phone = decoded.phone_number ?? null;

    let user = await this.usersService.findByFirebaseUid(firebaseUid);
    if (user) {
      return this.issueTokens(
        await this.usersService.update(user.id, {
          fullName: fullName ?? user.fullName,
          avatarUrl: avatarUrl ?? user.avatarUrl,
          email: email ?? user.email,
          phone: phone ?? user.phone,
        }),
      );
    }
    if (email) {
      const byEmail = await this.usersService.findByEmail(email);
      if (byEmail) {
        user = await this.usersService.update(byEmail.id, {
          firebaseUid,
          fullName: fullName ?? byEmail.fullName,
          avatarUrl: avatarUrl ?? byEmail.avatarUrl,
        });
        return this.issueTokens(user);
      }
    }
    if (phone) {
      const byPhone = await this.usersService.findByPhone(phone);
      if (byPhone) {
        user = await this.usersService.update(byPhone.id, {
          firebaseUid,
          fullName: fullName ?? byPhone.fullName,
          avatarUrl: avatarUrl ?? byPhone.avatarUrl,
          email: email ?? byPhone.email,
        });
        return this.issueTokens(user);
      }
    }
    user = await this.usersService.create({
      firebaseUid,
      email,
      phone,
      fullName,
      avatarUrl,
      role: 'customer',
    });
    return this.issueTokens(user);
  }

  async loginGoogle(idToken: string): Promise<AuthResponse> {
    // TODO: Verify idToken with Google (e.g. google-auth-library); extract email, name, picture, sub
    // For now we create/find by a placeholder and issue JWT
    const email = `google-${idToken.slice(0, 20)}@placeholder.local`;
    let user = await this.usersService.findByEmail(email);
    if (!user) {
      user = await this.usersService.create({
        email,
        fullName: 'Google User',
        googleId: idToken.slice(0, 50),
        role: 'customer',
      });
    }
    return this.issueTokens(user);
  }

  async sendOtp(phone: string): Promise<{ success: boolean; message?: string }> {
    // TODO: Integrate SMS provider (Twilio, MSG91, etc.)
    return { success: true, message: 'OTP sent (stub)' };
  }

  async verifyOtp(phone: string, otp: string): Promise<AuthResponse> {
    // TODO: Verify OTP with provider
    let user = await this.usersService.findByPhone(phone);
    if (!user) {
      user = await this.usersService.create({
        phone,
        fullName: null,
        role: 'customer',
        phoneVerifiedAt: new Date(),
      });
    }
    return this.issueTokens(user);
  }

  async refresh(refreshToken: string): Promise<{ accessToken: string; expiresIn: number }> {
    try {
      const refreshSecret =
        this.config.get<string>('JWT_REFRESH_SECRET') ??
        this.config.get<string>('JWT_SECRET') ??
        'wraplab-dev-secret';
      const payload = this.jwtService.verify<TokenPayload>(refreshToken, {
        secret: refreshSecret,
      });
      const user = await this.usersService.findOne(payload.sub);
      if (!user) throw new UnauthorizedException('User not found');
      const accessToken = this.jwtService.sign(
        { sub: user.id, email: user.email, role: user.role },
        { expiresIn: this.config.get('JWT_EXPIRES', '7d') },
      );
      const expiresIn = 60 * 60 * 24 * 7; // 7 days in seconds
      return { accessToken, expiresIn };
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  async logout(_refreshToken?: string): Promise<{ success: boolean }> {
    // TODO: Invalidate refresh token in Redis/DB if stored
    return { success: true };
  }

  private issueTokens(user: User): AuthResponse {
    const payload: TokenPayload = { sub: user.id, email: user.email ?? undefined, role: user.role };
    const accessToken = this.jwtService.sign(payload, {
      expiresIn: this.config.get('JWT_EXPIRES', '7d'),
    });
    const refreshSecret =
      this.config.get<string>('JWT_REFRESH_SECRET') ??
      this.config.get<string>('JWT_SECRET') ??
      'wraplab-dev-secret';
    const refreshToken = this.jwtService.sign(payload, {
      secret: refreshSecret,
      expiresIn: this.config.get('JWT_REFRESH_EXPIRES', '30d'),
    });
    const expiresIn = 60 * 60 * 24 * 7;
    return {
      accessToken,
      refreshToken,
      expiresIn,
      user: {
        id: user.id,
        email: user.email ?? null,
        phone: user.phone ?? null,
        fullName: user.fullName ?? null,
        avatarUrl: user.avatarUrl ?? null,
        role: user.role,
      },
    };
  }
}

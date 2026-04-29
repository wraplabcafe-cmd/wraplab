import { Injectable, Logger, OnModuleInit, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';

/**
 * Verifies Firebase Auth ID tokens only. Application data stays in PostgreSQL; we do not use
 * Firestore, RTDB, or other Firebase data products from the API.
 */
@Injectable()
export class FirebaseAdminService implements OnModuleInit {
  private readonly logger = new Logger(FirebaseAdminService.name);
  private ready = false;

  constructor(private readonly config: ConfigService) {}

  onModuleInit() {
    const json = this.config.get<string>('FIREBASE_SERVICE_ACCOUNT')?.trim();
    try {
      if (json) {
        if (admin.apps.length === 0) {
          const serviceAccount = JSON.parse(json) as admin.ServiceAccount;
          admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
        }
        this.ready = true;
        return;
      }
      if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
        if (admin.apps.length === 0) {
          // Uses the JSON key file at GOOGLE_APPLICATION_CREDENTIALS
          admin.initializeApp();
        }
        this.ready = true;
        return;
      }
    } catch (e) {
      this.logger.error(`Failed to initialize Firebase Admin: ${e instanceof Error ? e.message : e}`);
    }
    this.logger.warn(
      'Firebase Admin not configured (set FIREBASE_SERVICE_ACCOUNT JSON or GOOGLE_APPLICATION_CREDENTIALS to a key file). POST /auth/firebase is disabled until then.',
    );
  }

  isEnabled(): boolean {
    return this.ready;
  }

  async verifyIdToken(idToken: string): Promise<admin.auth.DecodedIdToken> {
    if (!this.ready) {
      throw new ServiceUnavailableException(
        'Firebase is not configured on the server. Set FIREBASE_SERVICE_ACCOUNT in apps/api/.env',
      );
    }
    return admin.auth().verifyIdToken(idToken, true);
  }
}

import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  async registerToken(_userId: string, _token: string, _platform: string) {
    return { success: true };
  }
}

import { Injectable } from '@nestjs/common';

@Injectable()
export class PaymentsService {
  async createRazorpayOrder(_amount: number, _orderId: string) {
    // TODO: Razorpay integration
    return { razorpayOrderId: 'stub', amount: 0 };
  }

  async verifyPayment(_orderId: string, _paymentId: string, _signature: string) {
    // TODO: Verify Razorpay signature
    return { success: true };
  }
}

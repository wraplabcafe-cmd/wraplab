import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { AdminService } from './admin.service';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminController {
  constructor(private readonly service: AdminService) {}

  @Get('dashboard')
  async getDashboard() {
    return this.service.getDashboard();
  }

  @Get('customers')
  async getCustomers(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    const l = limit != null ? parseInt(limit, 10) : 20;
    const o = offset != null ? parseInt(offset, 10) : 0;
    return this.service.getCustomers(l, o);
  }

  @Get('subscriptions')
  async getSubscriptions(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
    @Query('status') status?: string,
  ) {
    const l = limit != null ? parseInt(limit, 10) : 20;
    const o = offset != null ? parseInt(offset, 10) : 0;
    return this.service.getSubscriptions(l, o, status);
  }

  @Get('orders')
  async getOrders(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
    @Query('status') status?: string,
  ) {
    const l = limit != null ? parseInt(limit, 10) : 20;
    const o = offset != null ? parseInt(offset, 10) : 0;
    return this.service.getOrders(l, o, status);
  }
}

import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { User } from '../../common/entities/user.entity';
import { DietLogsService } from './diet-logs.service';
import { CreateDietLogDto } from './dto/create-diet-log.dto';
import { UpdateDietLogDto } from './dto/update-diet-log.dto';
import { DietLogsQueryDto } from './dto/diet-logs-query.dto';

@Controller('diet-logs')
@UseGuards(JwtAuthGuard)
export class DietLogsController {
  constructor(private readonly service: DietLogsService) {}

  @Get()
  async findAll(@CurrentUser() user: User, @Query() query: DietLogsQueryDto) {
    return this.service.findAll(user.id, query.from, query.to);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @CurrentUser() user: User) {
    return this.service.findOne(id, user.id);
  }

  @Post()
  async create(@CurrentUser() user: User, @Body() dto: CreateDietLogDto) {
    return this.service.create(user.id, dto);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Body() dto: UpdateDietLogDto,
  ) {
    return this.service.update(id, user.id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @CurrentUser() user: User) {
    return this.service.remove(id, user.id);
  }
}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DietLog } from '../../common/entities/diet-log.entity';
import { DietLogsController } from './diet-logs.controller';
import { DietLogsService } from './diet-logs.service';

@Module({
  imports: [TypeOrmModule.forFeature([DietLog])],
  controllers: [DietLogsController],
  providers: [DietLogsService],
  exports: [DietLogsService],
})
export class DietLogsModule {}

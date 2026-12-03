import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { District } from './entities/districts.entity';
import { DistrictService } from './districts.service';
import { DistrictsController } from './districts.controller';

@Module({
  imports: [TypeOrmModule.forFeature([District])],
  providers: [DistrictService],
  controllers: [DistrictsController],
})
export class DistrictsModule {}

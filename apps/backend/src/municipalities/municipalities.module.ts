import { TypeOrmModule } from '@nestjs/typeorm';
import { Municipality } from './entities/municipality.entity';
import { MunicipalityService } from './municipalities.service';
import { MunicipalitiesController } from './municipalities.controller';
import { Module } from '@nestjs/common';

@Module({
  imports: [TypeOrmModule.forFeature([Municipality])],
  providers: [MunicipalityService],
  controllers: [MunicipalitiesController],
})
export class MunicipalityModule {}

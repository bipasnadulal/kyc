import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { MunicipalityService } from './municipalities.service';
import { CreateMunicipalitiesDto } from './dto/create-muncipalities.dto';
import { UpdateMunicipalitiesDto } from './dto/update-muncipalities.dto';

@Controller('municipality')
export class MunicipalitiesController {
  constructor(private readonly municipalityService: MunicipalityService) {}

  @Get()
  findAll() {
    return this.municipalityService.findAll();
  }

  @Post()
  create(@Body() createMunicipalitiesDto: CreateMunicipalitiesDto) {
    return this.municipalityService.create(createMunicipalitiesDto);
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body() updateMuncipalitiesDto: UpdateMunicipalitiesDto,
  ) {
    return this.municipalityService.update(id, updateMuncipalitiesDto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.municipalityService.remove(id);
  }
}

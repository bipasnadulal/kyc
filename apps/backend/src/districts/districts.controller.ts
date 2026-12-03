import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import { DistrictService } from './districts.service';
import { CreateDistrictDto } from './dto/create-districts.dto';
import { UpdateDistrictsDto } from './dto/update-districts.dto';

@Controller('districts')
export class DistrictsController {
  constructor(private readonly districtsService: DistrictService) {}

  @Get()
  findAll() {
    return this.districtsService.findAll();
  }

  @Post()
  create(@Body() createDistrictDto: CreateDistrictDto) {
    return this.districtsService.create(createDistrictDto);
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body() updateDistrictsDto: UpdateDistrictsDto,
  ) {
    return this.districtsService.update(id, updateDistrictsDto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.districtsService.remove(id);
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Province } from './entities/provinces.entity';
import { CreateProvinceDto } from './dto/create-provinces.dto';
import { UpdateProvincesDto } from './dto/update-provinces.dto';

@Injectable()
export class ProvincesService {
  constructor(
    @InjectRepository(Province)
    private readonly provinceRepository: Repository<Province>,
  ) {}

  findAll() {
    return this.provinceRepository.find();
  }

  async create(createProvinceDto: CreateProvinceDto) {
    const provinces = this.provinceRepository.create(createProvinceDto);

    return this.provinceRepository.save(provinces);
  }

  async findOne(id: number) {
    const province = await this.provinceRepository.findOne({
      where: { id },
    });
    if (!province) {
      throw new NotFoundException('Province id not found');
    }

    return province;
  }

  async update(id: number, updateProvinceDto: UpdateProvincesDto) {
    const provinces = await this.provinceRepository.preload({
      id,
      ...updateProvinceDto,
    });

    if (!provinces) {
      throw new NotFoundException(`Province with ID ${id} not found`);
    }

    return this.provinceRepository.save(provinces);
  }

  async remove(id: number) {
    const provinces = await this.provinceRepository.findOne({
    where: { id },
    });

    if (!provinces) {
      throw new NotFoundException(`Province with ID ${id} not found`);
    }

    await this.provinceRepository.remove(provinces);

    return {
      message: 'Province deleted successfully',
    };
  }
}

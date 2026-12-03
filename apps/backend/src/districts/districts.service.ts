import { InjectRepository } from '@nestjs/typeorm';
import { District } from './entities/districts.entity';
import { Repository } from 'typeorm';
import { CreateDistrictDto } from './dto/create-districts.dto';
import { NotFoundException } from '@nestjs/common';
import { UpdateDistrictsDto } from './dto/update-districts.dto';

export class DistrictService {
  constructor(
    @InjectRepository(District)
    private readonly districtRepository: Repository<District>,
  ) {}

  findAll() {
    return this.districtRepository.find({
      relations: { province: true },
    });
  }

  async create(createDistrictDto: CreateDistrictDto) {
    const districts = this.districtRepository.create(createDistrictDto);

    return this.districtRepository.save(districts);
  }

  async findOne(id: number) {
    const district = await this.districtRepository.findOne({
      where: { id },
    });
    if (!district) {
      throw new NotFoundException('District ID not found');
    }

    return district;
  }

  async update(id: number, updateDistrictsDto: UpdateDistrictsDto) {
    const district = await this.districtRepository.preload({
      id,
      ...updateDistrictsDto,
    });

    if (!district) {
      throw new NotFoundException(`District with ID ${id} not found`);
    }

    return this.districtRepository.save(district);
  }

  async remove(id: number) {
    const districts = await this.districtRepository.findOne({
      where: { id },
    });

    if (!districts) {
      throw new NotFoundException(`District with ID ${id} not found`);
    }

    await this.districtRepository.remove(districts);

    return {
      message: 'District deleted successfully.',
    };
  }
}

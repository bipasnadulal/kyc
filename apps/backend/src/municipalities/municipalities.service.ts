import { InjectRepository } from '@nestjs/typeorm';
import { Municipality } from './entities/municipality.entity';
import { Repository } from 'typeorm';
import { CreateMunicipalitiesDto } from './dto/create-muncipalities.dto';
import { UpdateMunicipalitiesDto } from './dto/update-muncipalities.dto';
import { NotFoundException } from '@nestjs/common';

export class MunicipalityService {
  constructor(
    @InjectRepository(Municipality)
    private readonly municipalityRepository: Repository<Municipality>,
  ) {}

  findAll() {
    return this.municipalityRepository.find({
      relations: { district: { province: true } },
    });
  }

  async create(createMuncipalitiesDto: CreateMunicipalitiesDto) {
    const municipalities = this.municipalityRepository.create(
      createMuncipalitiesDto,
    );

    return this.municipalityRepository.save(municipalities);
  }

  async findOne(id: number) {
    const municipality = await this.municipalityRepository.findOne({
      where: { id },
    });
    if (!municipality) {
      throw new NotFoundException('Muncipality ID not found');
    }

    return municipality;
  }

  async update(id: number, updateMunicipalitiesDto: UpdateMunicipalitiesDto) {
    const municipality = await this.municipalityRepository.preload({
      id,
      ...updateMunicipalitiesDto,
    });

    if (!municipality) {
      throw new NotFoundException(`Municipality with ID ${id} not found`);
    }

    return this.municipalityRepository.save(municipality);
  }

  async remove(id: number) {
    const municipality = await this.municipalityRepository.findOne({
      where: { id },
    });

    if (!municipality) {
      throw new NotFoundException(`Municipality with ID ${id} not found`);
    }

    await this.municipalityRepository.remove(municipality);

    return {
      message: 'District deleted successfully.',
    };
  }
}

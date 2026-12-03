import { Municipality } from './entities/municipality.entity';
import { Repository } from 'typeorm';
import { CreateMunicipalitiesDto } from './dto/create-muncipalities.dto';
import { UpdateMunicipalitiesDto } from './dto/update-muncipalities.dto';
export declare class MunicipalityService {
    private readonly municipalityRepository;
    constructor(municipalityRepository: Repository<Municipality>);
    findAll(): Promise<Municipality[]>;
    create(createMuncipalitiesDto: CreateMunicipalitiesDto): Promise<Municipality>;
    findOne(id: number): Promise<Municipality>;
    update(id: number, updateMunicipalitiesDto: UpdateMunicipalitiesDto): Promise<Municipality>;
    remove(id: number): Promise<{
        message: string;
    }>;
}

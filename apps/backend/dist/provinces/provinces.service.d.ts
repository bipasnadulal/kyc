import { Repository } from 'typeorm';
import { Province } from './entities/provinces.entity';
import { CreateProvinceDto } from './dto/create-provinces.dto';
import { UpdateProvincesDto } from './dto/update-provinces.dto';
export declare class ProvincesService {
    private readonly provinceRepository;
    constructor(provinceRepository: Repository<Province>);
    findAll(): Promise<Province[]>;
    create(createProvinceDto: CreateProvinceDto): Promise<Province>;
    findOne(id: number): Promise<Province>;
    update(id: number, updateProvinceDto: UpdateProvincesDto): Promise<Province>;
    remove(id: number): Promise<{
        message: string;
    }>;
}

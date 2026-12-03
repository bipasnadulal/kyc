import { District } from './entities/districts.entity';
import { Repository } from 'typeorm';
import { CreateDistrictDto } from './dto/create-districts.dto';
import { UpdateDistrictsDto } from './dto/update-districts.dto';
export declare class DistrictService {
    private readonly districtRepository;
    constructor(districtRepository: Repository<District>);
    findAll(): Promise<District[]>;
    create(createDistrictDto: CreateDistrictDto): Promise<District>;
    findOne(id: number): Promise<District>;
    update(id: number, updateDistrictsDto: UpdateDistrictsDto): Promise<District>;
    remove(id: number): Promise<{
        message: string;
    }>;
}

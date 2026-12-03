import { MunicipalityService } from './municipalities.service';
import { CreateMunicipalitiesDto } from './dto/create-muncipalities.dto';
import { UpdateMunicipalitiesDto } from './dto/update-muncipalities.dto';
export declare class MunicipalitiesController {
    private readonly municipalityService;
    constructor(municipalityService: MunicipalityService);
    findAll(): Promise<import("./entities/municipality.entity").Municipality[]>;
    create(createMunicipalitiesDto: CreateMunicipalitiesDto): Promise<import("./entities/municipality.entity").Municipality>;
    update(id: number, updateMuncipalitiesDto: UpdateMunicipalitiesDto): Promise<import("./entities/municipality.entity").Municipality>;
    remove(id: number): Promise<{
        message: string;
    }>;
}

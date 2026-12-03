import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

// multer handles the file uploads
import { diskStorage } from 'multer';
import { extname } from 'path';
import { randomUUID } from 'crypto';

import { KycService } from './kyc.service';
import { CreateKycDto } from './dto/create-kyc.dto';
import { UpdateKycDto } from './dto/update-kyc.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('kyc')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('kyc')
export class KycController {
  constructor(private readonly kycService: KycService) {}

  @Get()
  findAll() {
    return this.kycService.findAll();
  }

  @Post()
  @UseInterceptors(
    FileInterceptor('profilePhoto', {
      storage: diskStorage({
        destination: './uploads/kyc',

        filename: (req, file, callback) => {
          const extension = extname(file.originalname);
          const filename = `${randomUUID()}${extension}`;

          callback(null, filename);
        },
      }),

      fileFilter: (req, file, callback) => {
        if (!file.mimetype.startsWith('image/')) {
          return callback(new Error('Only image files are allowed'), false);
        }

        callback(null, true);
      },

      limits: {
        fileSize: 5 * 1024 * 1024,
      },
    }),
  )
  create(
    @Body() createKycDto: CreateKycDto,
    @UploadedFile() profilePhoto?: Express.Multer.File,
  ) {
    return this.kycService.create(createKycDto, profilePhoto);
  }

  // @Post('import')
  // @UseInterceptors(FileInterceptor('file'))
  // importCsv(@UploadedFile() file: Express.Multer.File) {
  //   return this.kycService.importCsv(file);
  // }

  @Post('import')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: {
        fileSize: 10 * 1024 * 1024,
      },
    }),
  )
  importCsv(@UploadedFile() file: Express.Multer.File) {
    return this.kycService.importCsv(file);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.kycService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(
    FileInterceptor('profilePhoto', {
      storage: diskStorage({
        destination: './uploads/kyc',

        filename: (req, file, callback) => {
          const extension = extname(file.originalname);
          const filename = `${randomUUID()}${extension}`;

          callback(null, filename);
        },
      }),

      fileFilter: (req, file, callback) => {
        if (!file.mimetype.startsWith('image/')) {
          return callback(new Error('Only image files are allowed'), false);
        }

        callback(null, true);
      },

      limits: {
        fileSize: 5 * 1024 * 1024,
      },
    }),
  )
  update(
    @Param('id') id: string,
    @Body() updateKycDto: UpdateKycDto,
    @UploadedFile() profilePhoto?: Express.Multer.File,
  ) {
    return this.kycService.update(id, updateKycDto, profilePhoto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.kycService.remove(id);
  }
}

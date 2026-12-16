import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  HttpCode,
  Post,
} from '@nestjs/common';
import { CurrentUser, Public } from '@nestjs/authentication';
import { DoctorService } from './doctor.service.js';
import { CreateDoctorDTO } from './dto/create-doctor.dto.js';
import { LoginDoctorDTO } from './dto/login-doctor.dto.js';
import { Doctor } from '../../schemas/doctor.schema.js';

@Controller('doctors')
export class DoctorController {
    constructor(private readonly doctorService : DoctorService){}

    @Public()
    @Post()
    async create(@Body() CreateDoctorDTO:CreateDoctorDTO){
        return await this.doctorService.create(CreateDoctorDTO)
    }
    @Public()
    @Post('login')
    @HttpCode(200)
     async login(@Body() loginDto: LoginDoctorDTO) {
    return await this.doctorService.login(loginDto);
  }
  @Get('me')
  me(@CurrentUser() doctor :Doctor){
    if (doctor.role !== 'doctor') {
      throw new ForbiddenException('Doctors only');
    }
    return doctor;
  }
}
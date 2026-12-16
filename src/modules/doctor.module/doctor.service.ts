import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { PasswordHasher, TokenService } from '@nestjs/authentication';
import { Model } from 'mongoose';
import { Doctor } from '../../schemas/doctor.schema.js';
import { CreateDoctorDTO } from './dto/create-doctor.dto.js';
import { LoginDoctorDTO } from './dto/login-doctor.dto.js';

@Injectable()
export class DoctorService {
  constructor(
    @InjectModel(Doctor.name) private readonly doctorModel: Model<Doctor>,
    private readonly tokens: TokenService,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async create(dto: CreateDoctorDTO) {
    // 1) Scramble the password so the real one is never stored.
    const password = await this.passwordHasher.hash(dto.password);

    try {
      // 2) Save ONLY the fields we allow.
      const doctor = await this.doctorModel.create({
        userName: dto.userName,
        email: dto.email.toLowerCase(),
        password,
        doctorCode: dto.doctorCode,
      });
     
      return {
        id: doctor.id,
        userName: doctor.userName,
        email: doctor.email,
     };
    } catch (error) {

      if ((error as { code?: number }).code === 11000) {
        throw new ConflictException('A doctor with this email or license already exists');
      }
      throw error;
    }
  }

  async login(dto: LoginDoctorDTO) {
    const doctor = await this.doctorModel.findOne({
      email: dto.email.toLowerCase(),
    });
   
    const valid = await this.passwordHasher.verify(dto.password, doctor?.password);
    if (!valid || !doctor) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.tokens.issue(doctor.id);
  }

  async findById(id: string) {
    return this.doctorModel.findById(id).select('-password');
  }
}
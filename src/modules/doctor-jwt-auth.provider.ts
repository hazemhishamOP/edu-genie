import { Injectable } from '@nestjs/common';
import {
  AuthenticationRegistry,
  JwtBearerProvider,
  type JwtClaims,
} from '@nestjs/authentication';
import { DoctorService } from './doctor.module/doctor.service.js';
import { Doctor } from '../schemas/doctor.schema.js';

@Injectable()
export class DoctorJwtAuth extends JwtBearerProvider<Doctor> {
  constructor(
    private readonly doctorService: DoctorService,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerProvider(this, { order: 1 });
  }

  validate({ sub }: JwtClaims) {
    return sub ? this.doctorService.findById(sub) : null;
  }
}
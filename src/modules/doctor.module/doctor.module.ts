import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DoctorController } from './doctor.controller.js';
import { DoctorService } from './doctor.service.js';
import { Doctor, DoctorSchema } from '../../schemas/doctor.schema.js';

@Module({
    providers:[DoctorService],
    controllers:[DoctorController],
    exports:[DoctorService],
    imports: [
    MongooseModule.forFeature([{ name: Doctor.name, schema: DoctorSchema }]),
  ],
})
export class DoctorModule {}
import { Module } from '@nestjs/common';
import { AuthenticationModule } from '@nestjs/authentication';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user.module/user.module.js';
import { JwtAuth } from './jwt-auth.provider.js';
import { DoctorModule } from './doctor.module/doctor.module.js';
import { DoctorJwtAuth } from './doctor-jwt-auth.provider.js';

@Module({
  imports: [
    AuthenticationModule.forRoot({
      accessToken: {
        key: 'enJVOtNEw0rn/4q98d/Dt3uYhd7Ii+FiVbebbU1MaCA=',
        ttl: '2h',
      },
      refreshToken: false,
    }),
    MongooseModule.forRoot(
      'mongodb+srv://hazemhisham2359_db_user:kUQQTghRxoIyj1Ju@cluster0.ngofmtu.mongodb.net/eduGenie',
    ),
    UserModule,
    DoctorModule,
  ],
  controllers: [],
  providers: [JwtAuth ,DoctorJwtAuth],
  exports: [],
})
export class AppModule {}

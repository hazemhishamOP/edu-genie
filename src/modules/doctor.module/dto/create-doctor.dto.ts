import {
    IsEmail,
    isNotEmpty,
    IsNotEmpty,
    IsOptional,
    IsString,
    MinLength,
} from 'class-validator'

export class CreateDoctorDTO{
    @IsString()
    @IsNotEmpty()
    userName: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @MinLength(8)
    password: string;

    @IsOptional()
    @IsString()
    doctorCode?: string;
}
import { IsEmail ,IsNotEmpty ,IsString } from "class-validator"; 

export class LoginDoctorDTO {
    @IsEmail()
    email:string ;
    
     @IsString()
     @IsNotEmpty()
     password: string;
}
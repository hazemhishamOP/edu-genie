import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDTO {
  @IsNotEmpty()
  @IsString()
  username: string;

  // No strength rule here: that belongs to sign-up, and passwords set under older rules must still sign in.
  @IsNotEmpty()
  @IsString()
  password: string;
}

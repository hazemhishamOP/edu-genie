import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { CurrentUser, Public } from '@nestjs/authentication';
import { UserService } from './user.service.js';
import { CreateUserDTO } from './dto/create-user.dto.js';
import { LoginDTO } from './dto/login.dto.js';
import { User } from '../../schemas/user.schema.js';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Public()
  @Post()
  async create(@Body() createUserDto: CreateUserDTO) {
    return await this.userService.create(createUserDto);
  }

  @Public()
  @Post('/login')
  @HttpCode(200)
  async login(@Body() loginDto: LoginDTO) {
    return await this.userService.login(loginDto);
  }

  @Get('me')
  me(@CurrentUser() user: User) {
    return user;
  }
}

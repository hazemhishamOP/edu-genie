import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { TokenService } from '@nestjs/authentication';
import { Model } from 'mongoose';
import { User } from '../../schemas/user.schema.js';
import { CreateUserDTO } from './dto/create-user.dto.js';
import { LoginDTO } from './dto/login.dto.js';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly tokens: TokenService,
  ) {}

  async create(createUserDto: CreateUserDTO) {
    const user = await this.userModel.create(createUserDto);
    return { id: user.id, username: user.username, email: user.email };
  }

  async login(loginDto: LoginDTO) {
    const user = await this.userModel.findOne({
      username: loginDto.username,
      password: loginDto.password,
    });
    if (!user) {
      throw new UnauthorizedException('Invalid username or password');
    }
    return this.tokens.issue(user.id);
  }

  async findById(id: string) {
    return this.userModel.findById(id).select('-password');
  }
}

import { Injectable } from '@nestjs/common';
import {
  AuthenticationRegistry,
  JwtBearerProvider,
  type JwtClaims,
} from '@nestjs/authentication';
import { UserService } from './user.module/user.service.js';
import { User } from '../schemas/user.schema.js';

// Checks the Bearer token on every request and loads the user it belongs to.
@Injectable()
export class JwtAuth extends JwtBearerProvider<User> {
  constructor(
    private readonly userService: UserService,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerProvider(this);
  }

  validate({ sub }: JwtClaims) {
    return sub ? this.userService.findById(sub) : null;
  }
}

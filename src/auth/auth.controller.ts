import { Controller, Post, Body } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Role } from '../roles/roles.enum';

@Controller('auth')
export class AuthController {
  constructor(private jwtService: JwtService) {}

  @Post('login')
  login(@Body('role') role: Role) {

    const token = this.jwtService.sign({
      sub: 1,
      roles: [role],
    });

    return { access_token: token };
  }
}

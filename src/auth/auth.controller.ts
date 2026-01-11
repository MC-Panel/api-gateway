import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { AUTH_SERVICE } from '../config/services';
import { ClientProxy } from '@nestjs/microservices';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject(AUTH_SERVICE) private readonly authClient: ClientProxy
  ) {}

  @Get('health')
  health() {
    return this.authClient.send({ cmd: 'auth.health' }, {});
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
   return this.authClient.send(
     { cmd: 'auth.login' },
     dto
   );
  }

  @Post('register')
  register(@Body() dto: RegisterDto) {
   return this.authClient.send(
     { cmd: 'auth.register' },
     dto
   );
  }
}
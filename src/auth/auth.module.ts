import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AUTH_SERVICE } from '../config/services';
import { envs } from '../config/envs';
import { AppController } from '../app.controller';

@Module({
  controllers: [AuthController, AppController],
  providers: [],
  imports: [
    ClientsModule.register([
    {
      name: AUTH_SERVICE,
      transport: Transport.TCP,
      options: {
        host: envs.authMicroserviceHost,
        port: envs.authMicroservicePort
      }
    }
  ])],
})
export class AuthModule {}
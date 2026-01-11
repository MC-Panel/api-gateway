import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { envs } from './config/envs';
import { RpcErrorInterceptor } from './common/rpc-error.interceptor';

async function bootstrap() {

  const prefix = 'Main-Gateway';
  const logger = new Logger(prefix);

  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api')
  app.useGlobalInterceptors(new RpcErrorInterceptor())

  await app.listen(envs.port);

  logger.log(`${prefix} running on port ${envs.port}`);
}
bootstrap();

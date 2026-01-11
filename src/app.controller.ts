import { Controller, Get } from '@nestjs/common';
import { API_GATEWAY } from './config/services';

@Controller("health")
export class AppController {
  constructor() {}

  @Get('/')
  health() {
    return {
      service: API_GATEWAY,
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}
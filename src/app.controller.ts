import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigService } from '@nestjs/config';
import { PORT } from './common/consts';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, private readonly configServe: ConfigService) {}

  @Get()
  getHello(): string {
    console.log(this.configServe.get(PORT))
    return this.appService.getHello();
  }
}

import { Controller, Get } from '@nestjs/common';
import { MainService } from './main.service';

@Controller('main')
export class MainController {
  constructor(private readonly mainSer: MainService) {}

  @Get('summary')
  async mainSummary() {
    const data = await this.mainSer.mainSummary();
    return data;
  }

  @Get('fullsummary')
  async adminSummary() {
    const data = await this.mainSer.adminSummary();
    return data;
  }
}

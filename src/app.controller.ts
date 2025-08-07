import { Controller, Get } from "@nestjs/common";
import { AppService } from "./app.service";

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get("heartbeat")
  getHeartbeat(): { status: string; timestamp: string; message: string } {
    return this.appService.getHeartbeat();
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}

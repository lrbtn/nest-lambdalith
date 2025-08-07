import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  getHello(): string {
    return "Hello World from NestJS Lambda!";
  }

  getHeartbeat(): { status: string; timestamp: string; message: string } {
    return {
      status: "healthy",
      timestamp: new Date().toISOString(),
      message: "NestJS Lambda function is running successfully",
    };
  }
}

import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { BodyReqUserDto } from './dto/body-req.dto';

interface ApiResponse {
  status: number;
  message: string;
  data?: any;
  error?: string;
  timestamp: string;
}

@Controller('/api/users')
export class UserController {
  @Post()
  // @HttpCode(200) //untuk mengubah status code
  testReceive(@Body() body: BodyReqUserDto): ApiResponse {
    return {
      status: HttpStatus.CREATED,
      message: 'Success',
      data: { body },
      timestamp: new Date().toISOString(),
    };
  }

  @Get('/sample')
  get(): string {
    return 'GET';
  }
}

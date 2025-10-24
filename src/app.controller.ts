import { Controller, Get } from '@nestjs/common';

@Controller('tasks')
export class AppController {
  @Get()
  getAllTasks() {
    return ['Belajar Nest Js', 'Ngopi dulu'];
  }
}

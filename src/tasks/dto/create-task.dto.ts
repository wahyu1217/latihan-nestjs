import { IsString, MinLength } from 'class-validator';
// dto digunakan untuk validasi dan struktur data dari client

export class CreateTaskDto {
  @IsString()
  @MinLength(3)
  title: string;

  @IsString()
  description: string;
}

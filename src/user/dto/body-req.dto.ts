import { IsNumber, IsString, MaxLength, Min } from 'class-validator';

export class BodyReqUserDto {
  @IsNumber()
  @Min(100)
  code: number;

  @IsString()
  @MaxLength(20)
  value: string;
}

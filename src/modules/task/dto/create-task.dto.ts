import { IsNotEmpty, IsString, IsInt } from 'class-validator';

export class createTaskDto {
  @IsNotEmpty()
  @IsString()
  name: string;
  @IsNotEmpty()
  @IsString()
  description: string;
  @IsNotEmpty()
  @IsInt()
  userId: number;
}

export class markTaskAsDoneDto {}

export class markTaskAsPendingDto {}

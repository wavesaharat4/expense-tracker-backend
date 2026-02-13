import { IsString, IsInt, Length, IsDateString } from 'class-validator';

export class CreateExpenseDto {
  @IsString()
  @Length(1, 120)
  title: string;

  @IsInt()
  amount: number;

  @IsString()
  category: string;

  @IsDateString()
  date: string;
}

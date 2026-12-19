import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Max,
  Min,
  MinLength,
} from 'class-validator';

export class CreateHabitDto {
  @ApiProperty({ example: 'Poranna medytacja' })
  @IsString()
  @MinLength(1)
  name: string;

  @ApiPropertyOptional({ example: '#AD5228', default: '#AD5228' })
  @IsOptional()
  @Matches(/^#[0-9A-Fa-f]{6}$/)
  color?: string;

  @ApiPropertyOptional({ example: '07:00', description: 'Godzina HH:mm' })
  @IsOptional()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  reminderTime?: string | null;

  @ApiPropertyOptional({
    example: [0, 1, 2, 3, 4, 5, 6],
    description: 'Dni tygodnia: 0 = niedziela, 6 = sobota',
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(7)
  @IsInt({ each: true })
  @Min(0, { each: true })
  @Max(6, { each: true })
  days?: number[];
}

export class UpdateHabitDto extends PartialType(CreateHabitDto) {}

export class CompleteHabitDto {
  @ApiProperty({ example: '2026-12-19', description: 'Data w formacie YYYY-MM-DD' })
  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  date: string;
}

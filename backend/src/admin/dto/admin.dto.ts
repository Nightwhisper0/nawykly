import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateUserStatusDto {
  @ApiProperty({ enum: ['active', 'blocked'], example: 'blocked' })
  @IsIn(['active', 'blocked'])
  status: 'active' | 'blocked';
}

export class UpdateSettingsDto {
  @ApiPropertyOptional({ example: 'Nawykly' })
  @IsOptional()
  @IsString()
  @MaxLength(80)
  siteName?: string;

  @ApiPropertyOptional({ example: 'Małe kroki, mocne korzenie.' })
  @IsOptional()
  @IsString()
  @MaxLength(240)
  announcement?: string;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  maintenanceMode?: boolean;
}

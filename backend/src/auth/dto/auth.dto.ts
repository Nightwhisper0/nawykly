import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'Aleks' })
  @IsString()
  @MinLength(2)
  name: string;

  @ApiProperty({ example: 'aleks@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'bezpieczne-haslo', minLength: 8 })
  @IsString()
  @MinLength(8)
  password: string;
}

export class LoginDto {
  @ApiProperty({ example: 'aleks@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'bezpieczne-haslo' })
  @IsString()
  @MinLength(8)
  password: string;
}

import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { LoginDto, RegisterDto } from './dto/auth.dto.js';
import { SAMPLE_USER } from '../common/sample-data.js';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  @Post('register')
  @ApiOperation({ summary: 'Rejestracja nowego użytkownika' })
  @ApiCreatedResponse({
    description: 'Konto zostało utworzone',
    schema: {
      example: {
        accessToken: 'sample-jwt-token',
        user: SAMPLE_USER,
      },
    },
  })
  register(@Body() dto: RegisterDto) {
    return {
      accessToken: 'sample-jwt-token',
      user: { ...SAMPLE_USER, name: dto.name, email: dto.email },
    };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Logowanie e-mailem i hasłem' })
  @ApiOkResponse({
    description: 'Zalogowano poprawnie',
    schema: {
      example: {
        accessToken: 'sample-jwt-token',
        user: SAMPLE_USER,
      },
    },
  })
  @ApiUnauthorizedResponse({ description: 'Nieprawidłowy e-mail lub hasło' })
  login(@Body() _dto: LoginDto) {
    return {
      accessToken: 'sample-jwt-token',
      user: SAMPLE_USER,
    };
  }

  @Get('me')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Dane zalogowanego użytkownika' })
  @ApiOkResponse({
    description: 'Profil użytkownika',
    schema: { example: SAMPLE_USER },
  })
  @ApiUnauthorizedResponse({ description: 'Brak lub nieprawidłowy token' })
  me() {
    return SAMPLE_USER;
  }
}

import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { UpdateSettingsDto, UpdateUserStatusDto } from './dto/admin.dto.js';
import { SAMPLE_ADMIN_USERS, SAMPLE_SETTINGS } from '../common/sample-data.js';

@ApiTags('admin')
@ApiBearerAuth()
@Controller('admin')
export class AdminController {
  @Get('users')
  @ApiOperation({ summary: 'Lista użytkowników w panelu admina' })
  @ApiOkResponse({
    description: 'Użytkownicy',
    schema: { example: SAMPLE_ADMIN_USERS },
  })
  users() {
    return SAMPLE_ADMIN_USERS;
  }

  @Patch('users/:id')
  @ApiParam({ name: 'id', example: 'usr_1' })
  @ApiOperation({ summary: 'Blokowanie lub odblokowanie konta' })
  @ApiOkResponse({
    description: 'Status konta zaktualizowany',
    schema: { example: { ...SAMPLE_ADMIN_USERS[0], status: 'blocked' } },
  })
  updateUser(@Param('id') id: string, @Body() dto: UpdateUserStatusDto) {
    return { ...SAMPLE_ADMIN_USERS[0], id, status: dto.status };
  }

  @Get('settings')
  @ApiOperation({ summary: 'Ustawienia aplikacji' })
  @ApiOkResponse({
    description: 'Ustawienia',
    schema: { example: SAMPLE_SETTINGS },
  })
  settings() {
    return SAMPLE_SETTINGS;
  }

  @Patch('settings')
  @ApiOperation({ summary: 'Zmiana ustawień aplikacji' })
  @ApiOkResponse({
    description: 'Ustawienia zapisane',
    schema: { example: SAMPLE_SETTINGS },
  })
  updateSettings(@Body() dto: UpdateSettingsDto) {
    return {
      ...SAMPLE_SETTINGS,
      ...dto,
      updatedAt: new Date().toISOString(),
    };
  }
}

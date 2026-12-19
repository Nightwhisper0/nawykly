import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { CompleteHabitDto, CreateHabitDto, UpdateHabitDto } from './dto/habit.dto.js';
import { SAMPLE_COMPLETION, SAMPLE_HABITS } from '../common/sample-data.js';

@ApiTags('habits')
@ApiBearerAuth()
@Controller('habits')
export class HabitsController {
  @Get()
  @ApiOperation({ summary: 'Lista nawyków użytkownika' })
  @ApiOkResponse({
    description: 'Nawyki użytkownika',
    schema: { example: SAMPLE_HABITS },
  })
  list() {
    return SAMPLE_HABITS;
  }

  @Post()
  @ApiOperation({ summary: 'Dodanie nawyku' })
  @ApiCreatedResponse({
    description: 'Nawyk utworzony',
    schema: { example: SAMPLE_HABITS[0] },
  })
  create(@Body() dto: CreateHabitDto) {
    return {
      ...SAMPLE_HABITS[0],
      name: dto.name,
      color: dto.color ?? '#AD5228',
      reminderTime: dto.reminderTime ?? '07:00',
      days: dto.days ?? [0, 1, 2, 3, 4, 5, 6],
    };
  }

  @Get(':id')
  @ApiParam({ name: 'id', example: 'hab_1' })
  @ApiOperation({ summary: 'Szczegóły nawyku' })
  @ApiOkResponse({
    description: 'Nawyk',
    schema: { example: SAMPLE_HABITS[0] },
  })
  detail(@Param('id') _id: string) {
    return SAMPLE_HABITS[0];
  }

  @Patch(':id')
  @ApiParam({ name: 'id', example: 'hab_1' })
  @ApiOperation({ summary: 'Edycja nawyku' })
  @ApiOkResponse({
    description: 'Nawyk zaktualizowany',
    schema: { example: SAMPLE_HABITS[0] },
  })
  update(@Param('id') _id: string, @Body() dto: UpdateHabitDto) {
    return { ...SAMPLE_HABITS[0], ...dto };
  }

  @Delete(':id')
  @ApiParam({ name: 'id', example: 'hab_1' })
  @ApiOperation({ summary: 'Usunięcie nawyku' })
  @ApiOkResponse({
    description: 'Nawyk usunięty',
    schema: { example: { success: true } },
  })
  remove(@Param('id') _id: string) {
    return { success: true };
  }

  @Post(':id/completions')
  @ApiParam({ name: 'id', example: 'hab_1' })
  @ApiOperation({ summary: 'Odhaczenie nawyku na wybrany dzień' })
  @ApiCreatedResponse({
    description: 'Odhaczenie zapisane',
    schema: { example: SAMPLE_COMPLETION },
  })
  complete(@Param('id') _id: string, @Body() dto: CompleteHabitDto) {
    return { ...SAMPLE_COMPLETION, habitId: _id, date: dto.date };
  }

  @Delete(':id/completions/:date')
  @ApiParam({ name: 'id', example: 'hab_1' })
  @ApiParam({ name: 'date', example: '2026-12-19' })
  @ApiOperation({ summary: 'Cofnięcie odhaczenia nawyku' })
  @ApiOkResponse({
    description: 'Odhaczenie usunięte',
    schema: { example: { success: true } },
  })
  uncomplete(@Param('id') _id: string, @Param('date') _date: string) {
    return { success: true };
  }
}

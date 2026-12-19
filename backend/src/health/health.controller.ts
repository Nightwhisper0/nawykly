import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Sprawdzenie kondycji API' })
  @ApiOkResponse({
    description: 'API działa',
    schema: {
      example: {
        status: 'ok',
        service: 'nawykly-api',
        uptime: 12.34,
        timestamp: '2026-12-19T10:00:00.000Z',
      },
    },
  })
  check() {
    return {
      status: 'ok',
      service: 'nawykly-api',
      uptime: Number(process.uptime().toFixed(2)),
      timestamp: new Date().toISOString(),
    };
  }
}

import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { AddFriendDto } from './dto/friend.dto.js';
import {
  SAMPLE_FRIEND_REQUESTS,
  SAMPLE_FRIENDS,
  SAMPLE_RANKING,
} from '../common/sample-data.js';

@ApiTags('friends')
@ApiBearerAuth()
@Controller('friends')
export class FriendsController {
  @Get()
  @ApiOperation({ summary: 'Lista zaakceptowanych znajomych' })
  @ApiOkResponse({
    description: 'Znajomi użytkownika',
    schema: { example: SAMPLE_FRIENDS },
  })
  list() {
    return SAMPLE_FRIENDS;
  }

  @Get('requests')
  @ApiOperation({ summary: 'Oczekujące zaproszenia do znajomych' })
  @ApiOkResponse({
    description: 'Zaproszenia',
    schema: { example: SAMPLE_FRIEND_REQUESTS },
  })
  requests() {
    return SAMPLE_FRIEND_REQUESTS;
  }

  @Post('requests')
  @ApiOperation({ summary: 'Wysłanie zaproszenia do znajomego' })
  @ApiCreatedResponse({
    description: 'Zaproszenie wysłane',
    schema: {
      example: {
        id: 'req_2',
        handle: '@marta',
        status: 'pending',
        createdAt: '2026-12-19T10:00:00.000Z',
      },
    },
  })
  invite(@Body() dto: AddFriendDto) {
    return {
      id: 'req_2',
      handle: dto.handle,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
  }

  @Post('requests/:id/accept')
  @ApiParam({ name: 'id', example: 'req_1' })
  @ApiOperation({ summary: 'Akceptacja zaproszenia' })
  @ApiOkResponse({
    description: 'Znajomy dodany do kręgu',
    schema: {
      example: {
        id: 'req_1',
        status: 'accepted',
        friend: SAMPLE_FRIENDS[0],
      },
    },
  })
  accept(@Param('id') id: string) {
    return {
      id,
      status: 'accepted',
      friend: SAMPLE_FRIENDS[0],
    };
  }

  @Get('ranking')
  @ApiOperation({ summary: 'Ranking znajomych według regularności' })
  @ApiOkResponse({
    description: 'Ranking',
    schema: { example: SAMPLE_RANKING },
  })
  ranking() {
    return SAMPLE_RANKING;
  }
}

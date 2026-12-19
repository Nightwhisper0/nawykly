import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CreateCheckoutDto } from './dto/billing.dto.js';
import { SAMPLE_SUBSCRIPTION } from '../common/sample-data.js';

@ApiTags('billing')
@ApiBearerAuth()
@Controller('billing')
export class BillingController {
  @Get('subscription')
  @ApiOperation({ summary: 'Aktualny status subskrypcji' })
  @ApiOkResponse({
    description: 'Subskrypcja użytkownika',
    schema: { example: SAMPLE_SUBSCRIPTION },
  })
  subscription() {
    return SAMPLE_SUBSCRIPTION;
  }

  @Post('checkout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Utworzenie sesji płatności Stripe' })
  @ApiOkResponse({
    description: 'Adres sesji płatności',
    schema: {
      example: {
        checkoutUrl: 'https://checkout.stripe.com/c/pay/sample-session',
        plan: 'PRO_MONTHLY',
      },
    },
  })
  checkout(@Body() dto: CreateCheckoutDto) {
    return {
      checkoutUrl: 'https://checkout.stripe.com/c/pay/sample-session',
      plan: dto.plan,
    };
  }

  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Webhook Stripe aktualizujący subskrypcję' })
  @ApiOkResponse({
    description: 'Webhook przyjęty',
    schema: { example: { received: true } },
  })
  webhook(@Body() _event: Record<string, unknown>) {
    return { received: true };
  }
}

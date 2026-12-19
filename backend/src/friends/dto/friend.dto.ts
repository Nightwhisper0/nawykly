import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class AddFriendDto {
  @ApiProperty({ example: '@marta', description: 'Nick lub adres e-mail znajomego' })
  @IsString()
  @MinLength(2)
  handle: string;
}

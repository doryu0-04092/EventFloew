import { IsString } from 'class-validator';

export class PresignTagImageDto {
  @IsString()
  contentType: string;
}

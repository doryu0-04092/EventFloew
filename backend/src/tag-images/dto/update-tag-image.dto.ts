import { IsString } from 'class-validator';

export class UpdateTagImageDto {
  @IsString()
  s3Key: string;
}

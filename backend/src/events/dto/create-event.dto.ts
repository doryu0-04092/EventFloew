import { IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';
import { EventStatus, LocationTag, TimeTag, EventTypeTag } from '@prisma/client';

export class CreateEventDto {
  @IsString()
  title: string;

  @IsDateString()
  startAt: string;

  @IsOptional()
  @IsEnum(EventStatus)
  status?: EventStatus;

  @IsOptional()
  @IsEnum(LocationTag)
  locationTag?: LocationTag;

  @IsOptional()
  @IsEnum(TimeTag)
  timeTag?: TimeTag;

  @IsOptional()
  @IsEnum(EventTypeTag)
  eventTypeTag?: EventTypeTag;

  @IsOptional()
  @IsString()
  memo?: string;
}

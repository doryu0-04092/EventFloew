import { IsEnum, IsInt, IsOptional, IsString, Min, IsNotEmpty } from 'class-validator';
import { ReservationStatus } from '@prisma/client';

export class CreateReservationDto {
  @IsString()
  @IsNotEmpty()
  attendeeName: string;

  @IsString()
  @IsNotEmpty()
  contact: string;

  @IsInt()
  @Min(1)
  partySize: number;

  @IsOptional()
  @IsEnum(ReservationStatus)
  status?: ReservationStatus;
}

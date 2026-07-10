import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';

@Controller()
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  @Get('events/:eventId/reservations')
  findAllByEvent(@Param('eventId', ParseIntPipe) eventId: number) {
    return this.reservationsService.findAllByEvent(eventId);
  }

  @Post('events/:eventId/reservations')
  create(
    @Param('eventId', ParseIntPipe) eventId: number,
    @Body() dto: CreateReservationDto,
  ) {
    return this.reservationsService.create(eventId, dto);
  }

  @Put('reservations/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateReservationDto,
  ) {
    return this.reservationsService.update(id, dto);
  }

  @Delete('reservations/:id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.reservationsService.remove(id);
  }
}

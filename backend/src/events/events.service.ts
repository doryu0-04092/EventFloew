import { Injectable } from '@nestjs/common';
import { ReservationStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

function withBookedCount<T extends { reservations: { partySize: number; status: ReservationStatus }[] }>(
  event: T,
) {
  const booked = event.reservations
    .filter((reservation) => reservation.status === ReservationStatus.CONFIRMED)
    .reduce((sum, reservation) => sum + reservation.partySize, 0);
  const waitlisted = event.reservations
    .filter((reservation) => reservation.status === ReservationStatus.WAITLISTED)
    .reduce((sum, reservation) => sum + reservation.partySize, 0);
  return { ...event, booked, waitlisted };
}

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const events = await this.prisma.event.findMany({
      where: { deletedAt: null },
      orderBy: { displayOrder: 'asc' },
      include: { reservations: true },
    });
    return events.map(withBookedCount);
  }

  async findOne(id: number) {
    const event = await this.prisma.event.findFirstOrThrow({
      where: { id, deletedAt: null },
      include: { reservations: true },
    });
    return withBookedCount(event);
  }

  async create(dto: CreateEventDto) {
    const last = await this.prisma.event.findFirst({
      orderBy: { displayOrder: 'desc' },
    });
    return this.prisma.event.create({
      data: {
        ...dto,
        startAt: new Date(dto.startAt),
        displayOrder: (last?.displayOrder ?? 0) + 1,
      },
    });
  }

  update(id: number, dto: UpdateEventDto) {
    return this.prisma.event.update({
      where: { id },
      data: {
        ...dto,
        startAt: dto.startAt ? new Date(dto.startAt) : undefined,
      },
    });
  }

  async reorder(orderedIds: number[]) {
    await this.prisma.$transaction(
      orderedIds.map((id, index) =>
        this.prisma.event.update({
          where: { id },
          data: { displayOrder: index },
        }),
      ),
    );
    return this.findAll();
  }

  toggleTimeline(id: number, showOnTimeline: boolean) {
    return this.prisma.event.update({
      where: { id },
      data: { showOnTimeline },
    });
  }

  remove(id: number) {
    return this.prisma.event.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}

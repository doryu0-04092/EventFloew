import { IsInt } from 'class-validator';

export class ReorderEventsDto {
  @IsInt({ each: true })
  orderedIds: number[];
}

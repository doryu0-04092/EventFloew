import { IsBoolean } from 'class-validator';

export class ToggleTimelineDto {
  @IsBoolean()
  showOnTimeline: boolean;
}

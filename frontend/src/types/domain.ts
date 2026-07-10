export type EventStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'DONE'
export type LocationTag = 'TOKYO' | 'OSAKA' | 'FUKUOKA' | 'NAGOYA'
export type TimeTag = 'MORNING' | 'NOON' | 'NIGHT'
export type EventTypeTag = 'SEMINAR' | 'NETWORKING' | 'EXHIBITION'
export type ReservationStatus = 'CONFIRMED' | 'CANCELLED' | 'WAITLISTED'

export interface Reservation {
  id: number
  eventId: number
  attendeeName: string
  contact: string | null
  partySize: number
  status: ReservationStatus
  createdAt: string
}

export interface EventItem {
  id: number
  title: string
  startAt: string
  status: EventStatus
  locationTag: LocationTag | null
  timeTag: TimeTag | null
  eventTypeTag: EventTypeTag | null
  memo: string | null
  showOnTimeline: boolean
  displayOrder: number
  reservations: Reservation[]
  booked: number
  waitlisted: number
  createdAt: string
  updatedAt: string
}

export interface CreateEventInput {
  title: string
  startAt: string
  status?: EventStatus
  locationTag?: LocationTag | null
  timeTag?: TimeTag | null
  eventTypeTag?: EventTypeTag | null
  memo?: string | null
}

export type UpdateEventInput = Partial<CreateEventInput>

export interface TagImage {
  id: number
  category: 'LOCATION' | 'TIME' | 'EVENT_TYPE'
  value: string
  s3Key: string
  url: string
}

export interface CreateReservationInput {
  attendeeName: string
  contact?: string
  partySize?: number
  status?: ReservationStatus
}

export const STATUS_LABELS: Record<EventStatus, string> = {
  SCHEDULED: '予定',
  IN_PROGRESS: '進行中',
  DONE: '完了',
}

export const LOCATION_LABELS: Record<LocationTag, string> = {
  TOKYO: '東京',
  OSAKA: '大阪',
  FUKUOKA: '福岡',
  NAGOYA: '名古屋',
}

export const TIME_LABELS: Record<TimeTag, string> = {
  MORNING: '朝',
  NOON: '昼',
  NIGHT: '夜',
}

export const EVENT_TYPE_LABELS: Record<EventTypeTag, string> = {
  SEMINAR: 'セミナー',
  NETWORKING: '交流会',
  EXHIBITION: '展示会',
}

export const RESERVATION_STATUS_LABELS: Record<ReservationStatus, string> = {
  CONFIRMED: '確定',
  CANCELLED: 'キャンセル',
  WAITLISTED: 'キャンセル待ち',
}

import { apiDelete, apiGet, apiPatch, apiPost, apiPut } from './client'
import type { CreateEventInput, EventItem, UpdateEventInput } from '../types/domain'

export function fetchEvents() {
  return apiGet<EventItem[]>('/events')
}

export function fetchEvent(id: number) {
  return apiGet<EventItem>(`/events/${id}`)
}

export function createEvent(input: CreateEventInput) {
  return apiPost<EventItem>('/events', input)
}

export function updateEvent(id: number, input: UpdateEventInput) {
  return apiPut<EventItem>(`/events/${id}`, input)
}

export function reorderEvents(orderedIds: number[]) {
  return apiPut<EventItem[]>('/events/reorder', { orderedIds })
}

export function toggleTimeline(id: number, showOnTimeline: boolean) {
  return apiPatch<EventItem>(`/events/${id}/show-on-timeline`, { showOnTimeline })
}

export function deleteEvent(id: number) {
  return apiDelete<void>(`/events/${id}`)
}

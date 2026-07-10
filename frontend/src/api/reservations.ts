import { apiDelete, apiGet, apiPost, apiPut } from './client'
import type { CreateReservationInput, Reservation } from '../types/domain'

export function fetchReservations(eventId: number) {
  return apiGet<Reservation[]>(`/events/${eventId}/reservations`)
}

export function createReservation(eventId: number, input: CreateReservationInput) {
  return apiPost<Reservation>(`/events/${eventId}/reservations`, input)
}

export function updateReservation(id: number, input: Partial<CreateReservationInput>) {
  return apiPut<Reservation>(`/reservations/${id}`, input)
}

export function deleteReservation(id: number) {
  return apiDelete<void>(`/reservations/${id}`)
}

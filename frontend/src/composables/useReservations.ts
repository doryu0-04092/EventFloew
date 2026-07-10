import { useMutation, useQueryClient } from '@tanstack/vue-query'
import * as reservationsApi from '../api/reservations'
import type { CreateReservationInput } from '../types/domain'

const EVENTS_KEY = ['events']

export function useCreateReservation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ eventId, input }: { eventId: number; input: CreateReservationInput }) =>
      reservationsApi.createReservation(eventId, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: EVENTS_KEY }),
  })
}

export function useUpdateReservation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: { id: number; input: Partial<CreateReservationInput> }) =>
      reservationsApi.updateReservation(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: EVENTS_KEY }),
  })
}

export function useDeleteReservation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => reservationsApi.deleteReservation(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: EVENTS_KEY }),
  })
}

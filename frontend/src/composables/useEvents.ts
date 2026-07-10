import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import * as eventsApi from '../api/events'
import type { CreateEventInput, UpdateEventInput } from '../types/domain'

const EVENTS_KEY = ['events']

export function useEventsQuery() {
  return useQuery({ queryKey: EVENTS_KEY, queryFn: eventsApi.fetchEvents })
}

export function useCreateEvent() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CreateEventInput) => eventsApi.createEvent(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: EVENTS_KEY }),
  })
}

export function useUpdateEvent() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: { id: number; input: UpdateEventInput }) =>
      eventsApi.updateEvent(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: EVENTS_KEY }),
  })
}

export function useReorderEvents() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (orderedIds: number[]) => eventsApi.reorderEvents(orderedIds),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: EVENTS_KEY }),
  })
}

export function useToggleTimeline() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, showOnTimeline }: { id: number; showOnTimeline: boolean }) =>
      eventsApi.toggleTimeline(id, showOnTimeline),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: EVENTS_KEY }),
  })
}

export function useDeleteEvent() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => eventsApi.deleteEvent(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: EVENTS_KEY }),
  })
}

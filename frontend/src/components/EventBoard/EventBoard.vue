<script setup lang="ts">
import { ref, watch } from 'vue'
import draggable from 'vuedraggable'
import type { EventItem, TagImage } from '../../types/domain'
import EventCard from '../EventCard/EventCard.vue'
import EventForm from '../EventForm/EventForm.vue'
import { useReorderEvents } from '../../composables/useEvents'

const props = defineProps<{
  events: EventItem[]
  tagImages: TagImage[]
}>()

const { mutate: reorderEvents } = useReorderEvents()

const localEvents = ref<EventItem[]>([...props.events])
watch(
  () => props.events,
  (value) => {
    localEvents.value = [...value]
  },
)

const showForm = ref(false)

function handleDragEnd() {
  reorderEvents(localEvents.value.map((event) => event.id))
}
</script>

<template>
  <div class="board">
    <div class="board-header">
      <h2>イベント</h2>
      <button type="button" class="add-btn" @click="showForm = true">+ 新規イベント</button>
    </div>

    <draggable
      v-model="localEvents"
      item-key="id"
      tag="div"
      class="grid"
      ghost-class="ghost"
      :animation="150"
      @end="handleDragEnd"
    >
      <template #item="{ element }">
        <EventCard :event="element" :tag-images="tagImages" />
      </template>
    </draggable>

    <p v-if="localEvents.length === 0" class="empty">イベントがありません。「+ 新規イベント」から作成してください。</p>
  </div>

  <EventForm v-if="showForm" @close="showForm = false" />
</template>

<style scoped>
.board {
  flex: 1;
  min-width: 0;
  padding: 16px;
  overflow-y: auto;
}

.board-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

h2 {
  margin: 0;
  font-size: 16px;
}

.add-btn {
  border: none;
  background: var(--color-primary);
  color: var(--color-primary-contrast);
  border-radius: 6px;
  padding: 8px 14px;
  font-size: 13px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  align-items: start;
}

.ghost {
  opacity: 0.4;
  border: 2px dashed var(--color-primary);
  border-radius: 10px;
}

.empty {
  color: var(--color-text-muted);
  font-size: 13px;
  margin-top: 16px;
}
</style>

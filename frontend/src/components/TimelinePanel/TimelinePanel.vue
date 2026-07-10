<script setup lang="ts">
import { computed } from 'vue'
import type { EventItem } from '../../types/domain'
import { STATUS_LABELS } from '../../types/domain'

const props = defineProps<{ events: EventItem[] }>()

const timelineEvents = computed(() =>
  props.events
    .filter((event) => event.showOnTimeline)
    .slice()
    .sort((a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime()),
)

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
</script>

<template>
  <aside class="timeline">
    <h2>時系列</h2>
    <ul v-if="timelineEvents.length > 0" class="list">
      <li v-for="event in timelineEvents" :key="event.id">
        <span class="date">{{ formatDate(event.startAt) }}</span>
        <span class="title">{{ event.title }}</span>
        <span class="status" :class="`status-${event.status.toLowerCase()}`">
          {{ STATUS_LABELS[event.status] }}
        </span>
      </li>
    </ul>
    <p v-else class="empty">チェックボックスをONにしたイベントがここに表示されます</p>
  </aside>
</template>

<style scoped>
.timeline {
  width: 280px;
  flex-shrink: 0;
  border-left: 1px solid var(--color-border);
  padding: 16px;
  overflow-y: auto;
}

h2 {
  margin: 0 0 16px;
  font-size: 16px;
}

.list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.list li {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 8px;
}

.date {
  font-size: 11px;
  color: var(--color-text-muted);
}

.title {
  font-size: 14px;
  font-weight: 600;
}

.status {
  align-self: flex-start;
  font-size: 11px;
  font-weight: 600;
  color: #fff;
  border-radius: 999px;
  padding: 2px 8px;
  margin-top: 2px;
}

.status-scheduled {
  background: var(--color-text-muted);
}

.status-in_progress {
  background: var(--color-warning);
}

.status-done {
  background: var(--color-success);
}

.empty {
  color: var(--color-text-muted);
  font-size: 13px;
}
</style>

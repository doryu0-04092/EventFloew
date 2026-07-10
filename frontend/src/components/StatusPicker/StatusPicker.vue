<script setup lang="ts">
import { ref } from 'vue'
import { onClickOutside } from '../../utils/onClickOutside'
import type { EventStatus } from '../../types/domain'
import { STATUS_LABELS } from '../../types/domain'

const props = defineProps<{ modelValue: EventStatus }>()
const emit = defineEmits<{ 'update:modelValue': [EventStatus] }>()

const options: EventStatus[] = ['SCHEDULED', 'IN_PROGRESS', 'DONE']
const isOpen = ref(false)
const rootRef = ref<HTMLElement | null>(null)

onClickOutside(rootRef, () => (isOpen.value = false))

function select(status: EventStatus) {
  isOpen.value = false
  if (status !== props.modelValue) {
    emit('update:modelValue', status)
  }
}
</script>

<template>
  <div ref="rootRef" class="status-picker">
    <button
      type="button"
      class="badge"
      :class="`status-${modelValue.toLowerCase()}`"
      @click="isOpen = !isOpen"
    >
      {{ STATUS_LABELS[modelValue] }}
    </button>
    <ul v-if="isOpen" class="menu">
      <li v-for="option in options" :key="option">
        <button type="button" @click="select(option)">
          {{ STATUS_LABELS[option] }}
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.status-picker {
  position: relative;
  display: inline-block;
}

.badge {
  border: none;
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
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

.menu {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 4px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  box-shadow: var(--shadow-card);
  list-style: none;
  padding: 4px;
  z-index: 40;
  min-width: 100px;
}

.menu button {
  width: 100%;
  text-align: left;
  padding: 6px 8px;
  border: none;
  background: transparent;
  border-radius: 4px;
  font-size: 13px;
  color: var(--color-text);
}

.menu button:hover {
  background: var(--color-surface-alt);
}
</style>

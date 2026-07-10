<script setup lang="ts">
import { ref } from 'vue'
import { useCreateEvent } from '../../composables/useEvents'

const emit = defineEmits<{ close: [] }>()

const { mutate: createEvent, isPending } = useCreateEvent()

const title = ref('')
const startAt = ref(new Date().toISOString().slice(0, 10))
const errorMessage = ref('')

function submit() {
  if (!title.value.trim()) {
    errorMessage.value = 'タイトルは必須です'
    return
  }
  createEvent(
    { title: title.value.trim(), startAt: new Date(startAt.value).toISOString() },
    { onSuccess: () => emit('close') },
  )
}
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <form class="modal" @submit.prevent="submit">
      <h3>新しいイベント</h3>

      <label>
        タイトル（必須）
        <input v-model="title" type="text" required />
      </label>
      <label>
        日付
        <input v-model="startAt" type="date" required />
      </label>

      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

      <div class="actions">
        <button type="button" class="btn-secondary" @click="emit('close')">キャンセル</button>
        <button type="submit" class="btn-primary" :disabled="isPending">作成</button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.modal {
  background: var(--color-surface);
  border-radius: 12px;
  padding: 24px;
  width: 320px;
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

h3 {
  margin: 0;
}

label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: var(--color-text-muted);
}

input {
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 8px 10px;
  font-size: 14px;
  background: var(--color-surface);
  color: var(--color-text);
}

.error {
  color: var(--color-danger);
  font-size: 12px;
  margin: 0;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

button {
  border: none;
  border-radius: 6px;
  padding: 8px 14px;
  font-size: 13px;
}

.btn-secondary {
  background: var(--color-surface-alt);
  color: var(--color-text);
}

.btn-primary {
  background: var(--color-primary);
  color: var(--color-primary-contrast);
}
</style>

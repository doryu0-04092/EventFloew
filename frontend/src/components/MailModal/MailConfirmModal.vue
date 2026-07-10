<script setup lang="ts">
import { computed, ref } from 'vue'
import type { EventItem } from '../../types/domain'

const props = defineProps<{
  event: EventItem
  bodyText: string
}>()

const emit = defineEmits<{ close: [] }>()

const contactOptions = computed(() =>
  props.event.reservations
    .filter((reservation) => reservation.contact)
    .map((reservation) => ({
      label: `${reservation.attendeeName}（${reservation.contact}）`,
      value: reservation.contact as string,
    })),
)

const toAddress = ref(contactOptions.value[0]?.value ?? 'guest@example.com')
const fromAddress = ref('organizer@example.com')
const isSent = ref(false)

const eventUrl = computed(() => `${window.location.origin}/events/${props.event.id}`)

function handleSend() {
  isSent.value = true
  setTimeout(() => emit('close'), 1200)
}
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <div class="modal">
      <h3>送信内容の確認</h3>
      <p class="note">
        これは確認画面です。実際のメール送信は行われません。
      </p>

      <label>
        送信元（架空）
        <input v-model="fromAddress" type="email" :disabled="isSent" />
      </label>
      <label>
        送信先
        <select v-if="contactOptions.length > 1" v-model="toAddress" :disabled="isSent">
          <option v-for="option in contactOptions" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
        <input v-else v-model="toAddress" type="email" :disabled="isSent" />
      </label>

      <div class="url-box">
        <span class="label">案内に含まれるURL</span>
        <code>{{ eventUrl }}</code>
      </div>

      <div class="body-preview">
        <span class="label">本文プレビュー</span>
        <p>{{ bodyText }}</p>
      </div>

      <p v-if="isSent" class="sent-feedback">✓ 送信しました（デモ）</p>

      <div class="actions">
        <button type="button" class="close" @click="emit('close')">閉じる</button>
        <button type="button" class="send" :disabled="isSent" @click="handleSend">送信</button>
      </div>
    </div>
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
  z-index: 110;
}

.modal {
  background: var(--color-surface);
  border-radius: 12px;
  padding: 24px;
  width: 420px;
  max-width: 92vw;
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

h3 {
  margin: 0;
}

.note {
  margin: 0;
  font-size: 12px;
  color: var(--color-warning);
}

label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  color: var(--color-text-muted);
}

input,
select {
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 6px 8px;
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 13px;
}

.url-box,
.body-preview {
  background: var(--color-surface-alt);
  border-radius: 8px;
  padding: 10px;
}

.label {
  display: block;
  font-size: 11px;
  color: var(--color-text-muted);
  margin-bottom: 4px;
  text-transform: uppercase;
}

code {
  word-break: break-all;
  font-size: 13px;
}

.body-preview p {
  margin: 0;
  font-size: 13px;
  white-space: pre-wrap;
}

.sent-feedback {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-success);
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.close {
  border: 1px solid var(--color-border);
  background: transparent;
  color: var(--color-text);
  border-radius: 6px;
  padding: 8px 14px;
  font-size: 13px;
}

.send {
  border: none;
  background: var(--color-primary);
  color: var(--color-primary-contrast);
  border-radius: 6px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 600;
}

.send:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>

<script setup lang="ts">
defineProps<{
  visible: boolean
  title: string
  message: string
}>()

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()
</script>

<template>
  <div v-if="visible" class="overlay" @click.self="emit('cancel')">
    <div class="dialog">
      <h3>{{ title }}</h3>
      <p>{{ message }}</p>
      <div class="actions">
        <button class="btn-secondary" @click="emit('cancel')">キャンセル</button>
        <button class="btn-danger" @click="emit('confirm')">削除する</button>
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
  z-index: 100;
}

.dialog {
  background: var(--color-surface);
  border-radius: 10px;
  padding: 24px;
  width: 320px;
  box-shadow: var(--shadow-card);
}

h3 {
  margin: 0 0 8px;
}

p {
  margin: 0 0 20px;
  color: var(--color-text-muted);
  font-size: 14px;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

button {
  padding: 8px 14px;
  border-radius: 6px;
  border: none;
  font-size: 14px;
}

.btn-secondary {
  background: var(--color-surface-alt);
  color: var(--color-text);
}

.btn-danger {
  background: var(--color-danger);
  color: #fff;
}
</style>

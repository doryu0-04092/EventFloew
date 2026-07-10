<script setup lang="ts">
import { ref } from 'vue'
import { onClickOutside } from '../../utils/onClickOutside'

const props = defineProps<{
  modelValue: string | null
  options: Record<string, string>
  placeholder: string
}>()
const emit = defineEmits<{ 'update:modelValue': [string | null] }>()

const isOpen = ref(false)
const rootRef = ref<HTMLElement | null>(null)

onClickOutside(rootRef, () => (isOpen.value = false))

function select(value: string | null) {
  isOpen.value = false
  if (value !== props.modelValue) {
    emit('update:modelValue', value)
  }
}
</script>

<template>
  <div ref="rootRef" class="tag-picker">
    <button type="button" class="tag" :class="{ empty: !modelValue }" @click="isOpen = !isOpen">
      {{ modelValue ? options[modelValue] : placeholder }}
    </button>
    <ul v-if="isOpen" class="menu">
      <li>
        <button type="button" @click="select(null)">未設定</button>
      </li>
      <li v-for="(label, value) in options" :key="value">
        <button type="button" @click="select(value)">{{ label }}</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.tag-picker {
  position: relative;
  display: inline-block;
}

.tag {
  border: 1px solid var(--color-border);
  background: var(--color-surface-alt);
  color: var(--color-text);
  border-radius: 6px;
  padding: 2px 8px;
  font-size: 12px;
}

.tag.empty {
  color: var(--color-text-muted);
  border-style: dashed;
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

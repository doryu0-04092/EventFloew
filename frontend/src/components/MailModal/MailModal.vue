<script setup lang="ts">
import { computed, ref } from 'vue'
import type { EventItem, TagImage } from '../../types/domain'

const props = defineProps<{
  event: EventItem
  tagImages: TagImage[]
}>()

const emit = defineEmits<{
  close: []
  proceed: [bodyText: string]
}>()

const bodyText = ref(
  `${props.event.title} のご案内です。\n日時: ${new Date(props.event.startAt).toLocaleString('ja-JP')}`,
)

const matchedImages = computed(() => {
  const tagValues = [props.event.locationTag, props.event.timeTag, props.event.eventTypeTag].filter(
    (value) => value !== null,
  ) as string[]
  return props.tagImages.filter((image) => tagValues.includes(image.value))
})
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <div class="modal">
      <header>
        <h3>{{ event.title }}</h3>
        <button type="button" class="send-icon" title="送信確認へ進む" @click="emit('proceed', bodyText)">
          ✉ 送信
        </button>
      </header>

      <div class="images" v-if="matchedImages.length > 0">
        <img v-for="image in matchedImages" :key="image.id" :src="image.url" :alt="image.value" />
      </div>
      <p v-else class="no-image">設定されたタグに対応する画像がありません</p>

      <textarea v-model="bodyText" rows="6" placeholder="案内文を入力"></textarea>

      <button type="button" class="close" @click="emit('close')">閉じる</button>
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

.modal {
  background: var(--color-surface);
  border-radius: 12px;
  padding: 20px;
  width: 420px;
  max-width: 92vw;
  box-shadow: var(--shadow-card);
}

header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

h3 {
  margin: 0;
  font-size: 16px;
}

.send-icon {
  border: none;
  background: var(--color-primary);
  color: var(--color-primary-contrast);
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 13px;
}

.images {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.images img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid var(--color-border);
}

.no-image {
  font-size: 12px;
  color: var(--color-text-muted);
  margin-bottom: 12px;
}

textarea {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface);
  color: var(--color-text);
  padding: 10px;
  font-size: 13px;
  resize: vertical;
}

.close {
  margin-top: 12px;
  border: 1px solid var(--color-border);
  background: var(--color-surface-alt);
  color: var(--color-text);
  border-radius: 6px;
  padding: 8px 14px;
  font-size: 13px;
}
</style>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { EventItem, TagImage } from '../../types/domain'
import { LOCATION_LABELS, TIME_LABELS, EVENT_TYPE_LABELS } from '../../types/domain'
import StatusPicker from '../StatusPicker/StatusPicker.vue'
import TagPicker from '../TagPicker/TagPicker.vue'
import CommentPopover from '../CommentPopover/CommentPopover.vue'
import ConfirmDialog from '../ConfirmDialog/ConfirmDialog.vue'
import MailModal from '../MailModal/MailModal.vue'
import MailConfirmModal from '../MailModal/MailConfirmModal.vue'
import { useDeleteEvent, useToggleTimeline, useUpdateEvent } from '../../composables/useEvents'
import { onClickOutside } from '../../utils/onClickOutside'

const props = defineProps<{
  event: EventItem
  tagImages: TagImage[]
}>()

const { mutate: updateEvent } = useUpdateEvent()
const { mutate: toggleTimeline } = useToggleTimeline()
const { mutate: deleteEvent } = useDeleteEvent()

const cardRef = ref<HTMLElement | null>(null)
const isCommentHovered = ref(false)
const isCommentPinned = ref(false)
const showCommentPopover = computed(() => isCommentHovered.value || isCommentPinned.value)
const showDeleteConfirm = ref(false)
const showMailModal = ref(false)
const showMailConfirm = ref(false)
const mailBodyDraft = ref('')

onClickOutside(cardRef, () => (isCommentPinned.value = false))

const dateValue = computed({
  get: () => new Date(props.event.startAt).toISOString().slice(0, 10),
  set: (value: string) => {
    if (!value) return
    updateEvent({ id: props.event.id, input: { startAt: new Date(value).toISOString() } })
  },
})

const isPastDate = computed(() => {
  const startOfToday = new Date()
  startOfToday.setHours(0, 0, 0, 0)
  return new Date(props.event.startAt) < startOfToday
})

function confirmDelete() {
  deleteEvent(props.event.id)
  showDeleteConfirm.value = false
}

function proceedToConfirm(bodyText: string) {
  mailBodyDraft.value = bodyText
  showMailModal.value = false
  showMailConfirm.value = true
}
</script>

<template>
  <div ref="cardRef" class="card">
    <div class="card-content" @mouseenter="isCommentHovered = true" @mouseleave="isCommentHovered = false">
      <div class="row top">
        <span class="title">{{ event.title }}</span>
        <div class="icons">
          <button
            type="button"
            class="icon-btn"
            :class="{ pinned: isCommentPinned }"
            title="コメント（登録者情報・メモ）をピン留め"
            @click="isCommentPinned = !isCommentPinned"
          >
            💬
          </button>
          <button type="button" class="icon-btn" title="案内を送る" @click="showMailModal = true">
            ✉
          </button>
          <button type="button" class="icon-btn danger" title="削除" @click="showDeleteConfirm = true">
            🗑
          </button>
        </div>
      </div>

      <div class="row middle">
        <input v-model="dateValue" type="date" class="date-input" :class="{ past: isPastDate }" />
        <StatusPicker
          :model-value="event.status"
          @update:model-value="(status) => updateEvent({ id: event.id, input: { status } })"
        />
      </div>

      <div class="row bottom">
        <div class="tags">
          <TagPicker
            :model-value="event.locationTag"
            :options="LOCATION_LABELS"
            placeholder="場所"
            @update:model-value="(value) => updateEvent({ id: event.id, input: { locationTag: value as any } })"
          />
          <TagPicker
            :model-value="event.timeTag"
            :options="TIME_LABELS"
            placeholder="時間"
            @update:model-value="(value) => updateEvent({ id: event.id, input: { timeTag: value as any } })"
          />
          <TagPicker
            :model-value="event.eventTypeTag"
            :options="EVENT_TYPE_LABELS"
            placeholder="内容"
            @update:model-value="(value) => updateEvent({ id: event.id, input: { eventTypeTag: value as any } })"
          />
        </div>
        <input
          type="checkbox"
          class="timeline-checkbox"
          :checked="event.showOnTimeline"
          title="時系列パネルに表示する"
          @change="toggleTimeline({ id: event.id, showOnTimeline: ($event.target as HTMLInputElement).checked })"
        />
      </div>
    </div>

    <CommentPopover v-if="showCommentPopover" :event="event" :read-only="!isCommentPinned" />

    <Teleport to="body">
      <ConfirmDialog
        :visible="showDeleteConfirm"
        title="イベントを削除しますか？"
        message="この操作は取り消せません。"
        @confirm="confirmDelete"
        @cancel="showDeleteConfirm = false"
      />

      <MailModal
        v-if="showMailModal"
        :event="event"
        :tag-images="tagImages"
        @close="showMailModal = false"
        @proceed="proceedToConfirm"
      />

      <MailConfirmModal
        v-if="showMailConfirm"
        :event="event"
        :body-text="mailBodyDraft"
        @close="showMailConfirm = false"
      />
    </Teleport>
  </div>
</template>

<style scoped>
.card {
  position: relative;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  box-shadow: var(--shadow-card);
}

.card-content {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.title {
  font-weight: 600;
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.icons {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
}

.icon-btn {
  border: none;
  background: transparent;
  font-size: 14px;
  padding: 2px 4px;
  border-radius: 4px;
  color: var(--color-text-muted);
}

.icon-btn:hover {
  background: var(--color-surface-alt);
}

.icon-btn.danger:hover {
  color: var(--color-danger);
}

.icon-btn.pinned {
  background: var(--color-surface-alt);
  color: var(--color-primary);
}

.date-input {
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 2px 6px;
  font-size: 12px;
  background: var(--color-surface);
  color: var(--color-text);
}

.date-input.past {
  border-color: var(--color-danger);
  color: var(--color-danger);
  font-weight: 600;
}

.bottom {
  align-items: flex-end;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.timeline-checkbox {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}
</style>

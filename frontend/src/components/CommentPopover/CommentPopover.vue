<script setup lang="ts">
import { ref, watch } from 'vue'
import type { EventItem } from '../../types/domain'
import { RESERVATION_STATUS_LABELS } from '../../types/domain'
import { useCreateReservation, useDeleteReservation } from '../../composables/useReservations'
import { useUpdateEvent } from '../../composables/useEvents'

const props = defineProps<{ event: EventItem }>()

const { mutate: createReservation } = useCreateReservation()
const { mutate: deleteReservation } = useDeleteReservation()
const { mutate: updateEvent } = useUpdateEvent()

const newName = ref('')
const newContact = ref('')
const newPartySize = ref(1)
const reservationError = ref('')

const memo = ref(props.event.memo ?? '')
watch(
  () => props.event.memo,
  (value) => {
    memo.value = value ?? ''
  },
)

function addReservation() {
  if (!newName.value.trim() || !newContact.value.trim() || !newPartySize.value || newPartySize.value < 1) {
    reservationError.value = '氏名・連絡先・人数は全て必須です'
    return
  }
  reservationError.value = ''
  createReservation({
    eventId: props.event.id,
    input: {
      attendeeName: newName.value.trim(),
      contact: newContact.value.trim(),
      partySize: newPartySize.value,
    },
  })
  newName.value = ''
  newContact.value = ''
  newPartySize.value = 1
}

function removeReservation(id: number) {
  deleteReservation(id)
}

function saveMemo() {
  if (memo.value !== (props.event.memo ?? '')) {
    updateEvent({ id: props.event.id, input: { memo: memo.value } })
  }
}
</script>

<template>
  <div class="popover" @click.stop>
    <section>
      <h4>登録者情報</h4>
      <ul v-if="event.reservations.length > 0" class="reservation-list">
        <li v-for="reservation in event.reservations" :key="reservation.id">
          <span class="name">{{ reservation.attendeeName }}</span>
          <span class="party">{{ reservation.partySize }}名</span>
          <span class="status">{{ RESERVATION_STATUS_LABELS[reservation.status] }}</span>
          <button type="button" class="remove" @click="removeReservation(reservation.id)">×</button>
        </li>
      </ul>
      <p v-else class="empty">登録者はまだいません</p>

      <div class="add-form">
        <input v-model="newName" type="text" placeholder="氏名" />
        <input v-model="newContact" type="text" placeholder="連絡先" />
        <input v-model.number="newPartySize" type="number" min="1" class="party-input" />
        <button type="button" @click="addReservation">追加</button>
      </div>
      <p v-if="reservationError" class="error">{{ reservationError }}</p>
    </section>

    <section>
      <h4>自由メモ</h4>
      <textarea v-model="memo" rows="3" placeholder="メモを入力" @blur="saveMemo"></textarea>
    </section>
  </div>
</template>

<style scoped>
.popover {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 4px;
  width: 280px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  box-shadow: var(--shadow-card);
  padding: 12px;
  z-index: 30;
  text-align: left;
}

h4 {
  margin: 0 0 6px;
  font-size: 12px;
  color: var(--color-text-muted);
  text-transform: uppercase;
}

section + section {
  margin-top: 12px;
  border-top: 1px solid var(--color-border);
  padding-top: 12px;
}

.reservation-list {
  list-style: none;
  padding: 0;
  margin: 0 0 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.reservation-list li {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}

.name {
  flex: 1;
}

.party,
.status {
  color: var(--color-text-muted);
  font-size: 11px;
}

.remove {
  border: none;
  background: transparent;
  color: var(--color-danger);
  font-size: 14px;
  padding: 0 4px;
}

.empty {
  color: var(--color-text-muted);
  font-size: 12px;
  margin: 0 0 8px;
}

.error {
  color: var(--color-danger);
  font-size: 11px;
  margin: 6px 0 0;
}

.add-form {
  display: flex;
  gap: 4px;
}

.add-form input {
  border: 1px solid var(--color-border);
  border-radius: 4px;
  padding: 4px 6px;
  font-size: 12px;
  background: var(--color-surface);
  color: var(--color-text);
  min-width: 0;
  flex: 1;
}

.party-input {
  flex: 0 0 42px;
}

.add-form button {
  border: none;
  background: var(--color-primary);
  color: var(--color-primary-contrast);
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 12px;
}

textarea {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 12px;
  padding: 6px;
  resize: vertical;
}
</style>

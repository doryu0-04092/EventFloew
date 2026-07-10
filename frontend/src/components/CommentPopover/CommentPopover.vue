<script setup lang="ts">
import { ref, watch } from 'vue'
import type { EventItem, ReservationStatus } from '../../types/domain'
import { RESERVATION_STATUS_LABELS } from '../../types/domain'
import { useCreateReservation, useDeleteReservation, useUpdateReservation } from '../../composables/useReservations'
import { useUpdateEvent } from '../../composables/useEvents'

const props = defineProps<{ event: EventItem; readOnly?: boolean }>()

const { mutate: createReservation } = useCreateReservation()
const { mutate: updateReservation } = useUpdateReservation()
const { mutate: deleteReservation } = useDeleteReservation()
const { mutate: updateEvent } = useUpdateEvent()

const RESERVATION_STATUS_OPTIONS = Object.keys(RESERVATION_STATUS_LABELS) as ReservationStatus[]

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

function updateReservationName(id: number, value: string) {
  if (!value.trim()) return
  updateReservation({ id, input: { attendeeName: value.trim() } })
}

function updateReservationContact(id: number, value: string) {
  if (!value.trim()) return
  updateReservation({ id, input: { contact: value.trim() } })
}

function updateReservationPartySize(id: number, value: number) {
  if (!value || value < 1) return
  updateReservation({ id, input: { partySize: value } })
}

function updateReservationStatus(id: number, value: ReservationStatus) {
  updateReservation({ id, input: { status: value } })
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
          <div class="reservation-row">
            <input
              class="name-input"
              type="text"
              :value="reservation.attendeeName"
              :disabled="readOnly"
              @change="updateReservationName(reservation.id, ($event.target as HTMLInputElement).value)"
            />
            <input
              class="party-input-inline"
              type="number"
              min="1"
              :value="reservation.partySize"
              :disabled="readOnly"
              @change="updateReservationPartySize(reservation.id, Number(($event.target as HTMLInputElement).value))"
            />
            <select
              class="status-select"
              :value="reservation.status"
              :disabled="readOnly"
              @change="updateReservationStatus(reservation.id, ($event.target as HTMLSelectElement).value as ReservationStatus)"
            >
              <option v-for="status in RESERVATION_STATUS_OPTIONS" :key="status" :value="status">
                {{ RESERVATION_STATUS_LABELS[status] }}
              </option>
            </select>
            <button v-if="!readOnly" type="button" class="remove" @click="removeReservation(reservation.id)">×</button>
          </div>
          <div class="reservation-row contact-row">
            <input
              class="contact-input"
              type="email"
              :value="reservation.contact"
              :disabled="readOnly"
              @change="updateReservationContact(reservation.id, ($event.target as HTMLInputElement).value)"
            />
          </div>
        </li>
      </ul>
      <p v-else class="empty">登録者はまだいません</p>

      <div v-if="!readOnly" class="add-form">
        <input v-model="newName" type="text" placeholder="氏名" />
        <input v-model="newContact" type="email" placeholder="連絡先（メールアドレス）" />
        <input v-model.number="newPartySize" type="number" min="1" class="party-input" />
        <button type="button" @click="addReservation">追加</button>
      </div>
      <p v-if="reservationError" class="error">{{ reservationError }}</p>
    </section>

    <section>
      <h4>自由メモ</h4>
      <textarea v-model="memo" rows="3" placeholder="メモを入力" :disabled="readOnly" @blur="saveMemo"></textarea>
    </section>
  </div>
</template>

<style scoped>
.popover {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 4px;
  width: 360px;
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
  gap: 8px;
}

.reservation-list li {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.reservation-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}

.reservation-row input,
.reservation-row select {
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 12px;
  padding: 3px 5px;
  min-width: 0;
}

.reservation-row input:disabled,
.reservation-row select:disabled,
textarea:disabled {
  background: transparent;
  border-color: transparent;
  color: var(--color-text);
  opacity: 1;
}

.name-input {
  flex: 1;
  font-weight: 600;
}

.party-input-inline {
  flex: 0 0 40px;
}

.status-select {
  flex: 0 0 auto;
}

.contact-row {
  padding-left: 2px;
}

.contact-input {
  flex: 1;
  color: var(--color-text-muted);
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

<script setup lang="ts">
import AppHeader from '../components/AppHeader/AppHeader.vue'
import EventBoard from '../components/EventBoard/EventBoard.vue'
import TimelinePanel from '../components/TimelinePanel/TimelinePanel.vue'
import { useEventsQuery } from '../composables/useEvents'
import { useTagImagesQuery } from '../composables/useTagImages'

const { data: events } = useEventsQuery()
const { data: tagImages } = useTagImagesQuery()
</script>

<template>
  <div class="dashboard">
    <AppHeader />
    <div class="content">
      <EventBoard :events="events ?? []" :tag-images="tagImages ?? []" />
      <TimelinePanel :events="events ?? []" />
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.content {
  flex: 1;
  display: flex;
  min-height: 0;
}
</style>

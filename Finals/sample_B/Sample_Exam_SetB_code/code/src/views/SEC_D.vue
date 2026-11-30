<script setup>
import { onMounted } from 'vue'
import { useEventsStore } from '@/stores/events'

const eventsStore = useEventsStore()

onMounted(() => {
  if (eventsStore.events.length === 0) {
    eventsStore.fetchEvents()
  }
})
</script>

<template>
  <!--
    Note: modify isLoggedIn Getter in auth.js to return false, to test the authentiction protection behavior required for Part D3
  -->
  <p v-if="eventsStore.error">Error: {{ eventsStore.error }}</p>
  <p>{{ eventsStore.availableCount }} events still have seats!</p>
  <ul>
    <li v-for="e in eventsStore.events" :key="e.id">
      {{ e.title }} ({{ e.seats }} seats left)
    </li>
  </ul>
</template>
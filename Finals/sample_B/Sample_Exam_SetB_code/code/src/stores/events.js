import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'

export const useEventsStore = defineStore('events', () => {
  // state
  const events = ref([])
  const error = ref(null)

  // getter
  const availableCount = computed(() =>
    events.value.filter(e => e.seats > 0).length
  )

  // action
  async function fetchEvents() {
    try {
      const response = await axios.get('http://localhost:8000/events')
      events.value = response.data
    } catch (err) {
      error.value = err.message
    }
  }

  return { events, error, availableCount, fetchEvents }
})
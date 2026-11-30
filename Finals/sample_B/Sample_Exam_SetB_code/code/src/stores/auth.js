import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  // getter
  const isLoggedIn = computed(() => true)

  return { isLoggedIn }
})
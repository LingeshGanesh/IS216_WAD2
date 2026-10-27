import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  // states
  const user = ref(null) // { username, role }
  const token = ref(null) // "fake-token"

  // getters
    // !! convert token.value into a strict boolean, keeping the original token.value result
  const isLoggedIn = computed(() => !!token.value)

  const isAdmin = computed(() => user.value?.role === 'admin')

  // actions
  async function login(username) {
    const role = username === "admin" ? "admin" : "student";
    user.value = { username, role };
    token.value = "fake-token";
    
  }

  function logout() {
    token.value = null
    user.value = null
  }

  return { user, token, isLoggedIn, isAdmin, login, logout }
})
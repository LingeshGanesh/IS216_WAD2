<script setup>
import { ref } from "vue"
import { useRoute, useRouter } from "vue-router"
import { useAuthStore } from "../stores/auth"

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const username = ref("")

function submit() {
  /* TODO: Part A - 
    - use auth store to login with the username entered by the user
    - redirect back after login if redirect query exists; otherwise redirect to /courses
        - hint: use route.query.redirect to get the redirect query param
  */
  if (!username.value.trim()) return

  auth.login(username.value.trim())

  
  router.push(route.query.redirect || "/courses")
}
</script>

<template>
  <div style="padding:16px; max-width: 420px;">
    <h2>Login</h2>

    <p>Login is mocked. Use username <code>admin</code> to become admin.</p>

    <label>
      Username:
      <input v-model.trim="username" placeholder="student or admin" />
    </label>

    <div style="margin-top: 12px;">
      <button @click="submit" :disabled="!username">
        Login
      </button>
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

const username = ref("");
const password = ref("");

onMounted(() => {
  if (auth.isLoggedIn) router.push("/events")
})

async function submit() {
  await auth.login(username.value, password.value);
  if (auth.isLoggedIn) {
    router.push(route.query.redirect || "/events");
  }
}
</script>

<template>
  <div style="padding:16px; max-width:420px;">
    <h2>Login</h2>

    <div class="login-fields">
      <label>
        Username
        <input v-model.trim="username" />
      </label>

      <label>
        Password
        <input type="password" v-model="password" />
      </label>

      <button  @click="submit">Login</button>

    </div>
  </div>
</template>

<style scoped>
.login-fields {
  display:flex; 
  flex-direction:column; 
  gap:10px;
}
</style>
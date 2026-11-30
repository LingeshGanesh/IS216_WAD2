<script setup>
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { usePlanStore } from "../stores/plan";

const router = useRouter();
const auth = useAuthStore();
const plan = usePlanStore();

function logout() {
  auth.logout();
  router.push("/courses");
}
</script>

<template>
  <!-- TODO: Part D -- 
    Navbar shows links to /courses, /plan, and /admin
    Navbar displays Planned (X) using plan.count
    Navbar shows login status and logout button
  -->
  <nav>
    <strong style="margin-right:auto;">MiniCourse Planner</strong>

    <RouterLink to="/courses">Courses</RouterLink>
    <RouterLink to="/plan">Planned ({{ plan.count }})</RouterLink>
    <RouterLink to="/admin">Admin</RouterLink>

    <span v-if="auth.isLoggedIn" style="margin-left: 12px;">
      Hello, {{ auth.user.username }} ({{ auth.user.role }})
    </span>

    <RouterLink v-if="!auth.isLoggedIn" to="/login">Login</RouterLink>
    <button v-else @click="logout">Logout</button>
  </nav>
</template>

<style scoped>
  nav {
    display:flex; 
    gap:16px; 
    align-items:center; 
    padding:12px; 
    border-bottom:1px solid #ddd;
  }
</style>
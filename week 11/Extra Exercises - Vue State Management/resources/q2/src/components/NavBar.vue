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

    <a href="#">Courses</a>
    <a href="#">Planned (0)</a>
    <a href="#">Admin</a>

    <span>
      Hello, username (user role )
    </span>

    <a href="#">Login</a>

    <button @click="logout">Logout</button>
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
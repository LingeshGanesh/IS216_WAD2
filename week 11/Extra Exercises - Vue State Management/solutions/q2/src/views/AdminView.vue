<script setup>
import { useAuthStore } from "../stores/auth"
import { usePlanStore } from "../stores/plan"

const auth = useAuthStore()
const plan = usePlanStore()
</script>

<template>
  <div style="padding:16px;">
    <h2>Admin Dashboard</h2>

    <p><strong>User:</strong> {{ auth.user?.username }}</p>
    <p><strong>Role:</strong> {{ auth.user?.role }}</p>

    <hr />

    <p>This is an admin-only page. Example admin info:</p>
    <p><strong>Current planned courses (global store):</strong> {{ plan.count }}</p>
  </div>
</template>
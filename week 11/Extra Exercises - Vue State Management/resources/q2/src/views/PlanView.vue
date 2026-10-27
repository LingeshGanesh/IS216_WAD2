<script setup>
import { usePlanStore } from "../stores/plan";

const plan = usePlanStore();
</script>

<template>
  <div style="padding:16px;">
    <h2>My Plan</h2>

    <p v-if="plan.count === 0">Your plan is empty.</p>

    <div v-else>
      <p><strong>Courses planned:</strong> {{ plan.count }}</p>
      <p><strong>Total credits:</strong> {{ plan.totalCredits }}</p>

      <button @click="plan.clear">Clear Plan</button>

      <ul style="margin-top: 12px; padding-left: 18px;">
        <li v-for="c in plan.planned" :key="c.code" style="margin: 8px 0;">
          {{ c.code }} — {{ c.title }} ({{ c.credits }} credits)
          <button @click="plan.remove(c.code)" style="margin-left: 8px;">
            Remove
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>
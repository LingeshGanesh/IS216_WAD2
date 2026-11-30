<script setup>
import { usePlanStore } from "../stores/plan";

const plan = usePlanStore();

defineProps({
  course: { type: Object, required: true }
});
</script>

<template>
  <div class="course-view">
    <h3 style="margin:0 0 8px 0;">
      <RouterLink :to="`/courses/${course.code}`">{{ course.code }}</RouterLink>
      — {{ course.title }}
    </h3>

    <p style="margin:0 0 12px 0;">Credits: {{ course.credits }}</p>

    <button @click="plan.toggle(course)">
      {{ plan.hasCourse(course.code) ? "Remove from Plan" : "Add to Plan" }}
    </button>
  </div>
</template>

<style scoped>
.course-view {
    border: 1px solid #ddd; 
    padding: 12px; 
    border-radius: 8px;
}
</style>
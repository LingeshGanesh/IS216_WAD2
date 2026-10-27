<script setup>
import { computed } from "vue"
import { useRoute, useRouter } from "vue-router"
import { COURSE_LIST } from "../data/courses"
import { usePlanStore } from "../stores/plan"

const route = useRoute()
const router = useRouter()
const plan = usePlanStore()

const code = computed(() => String(route.params.code || "").toUpperCase())

const course = computed(() => COURSE_LIST.find((c) => c.code === code.value))
</script>

<template>
  <!-- TODO: Part E - 
   show course details for the course code in the route param
    - if course is not found, show "Course not found" message
    - show a back button to go back to /courses
    - show a button to add/remove from plan using plan.toggle(course)
  
  -->
  <div style="padding:16px;">
    <button @click="router.push('/courses')">← Back to Courses</button>

    <div v-if="!course" style="margin-top: 12px;">
      <h2>Course not found</h2>
      <RouterLink to="/courses">Go back</RouterLink>
    </div>

    <div v-else style="margin-top: 12px;">
      <h2>{{ course.code }} — {{ course.title }}</h2>
      <p><strong>Credits:</strong> {{ course.credits }}</p>

      <button @click="plan.toggle(course)">
        {{ plan.hasCourse(course.code) ? "Remove from Plan" : "Add to Plan" }}
      </button>
    </div>
  </div>
</template>
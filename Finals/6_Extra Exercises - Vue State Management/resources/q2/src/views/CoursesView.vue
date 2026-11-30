<script setup>
import { ref, computed } from "vue"
import CourseCard from "../components/CourseCard.vue"
import { COURSE_LIST } from "../data/courses"

const keyword = ref("")

const courses = ref(COURSE_LIST)

// simple search: computed filters using v-model keyword
const filteredCourses = computed(() => {
  const k = keyword.value.trim().toLowerCase()
  if (!k) return courses.value

  return courses.value.filter((c) => {
    return (
      c.code.toLowerCase().includes(k) ||
      c.title.toLowerCase().includes(k)
    )
  })
})
</script>

<template>
  <div style="padding:16px;">
    <h2>Courses</h2>

    <label>
      Search:
      <input v-model="keyword" placeholder="e.g., WAD" />
    </label>

    <p style="color:#555;">Showing {{ filteredCourses.length }} course(s)</p>

    <div class="course-card">
      <CourseCard v-for="c in filteredCourses" :key="c.code" :course="c" />
    </div>
  </div>
</template>

<style scoped>

.course-card {
  display:grid; 
  grid-template-columns: repeat(2, 1fr); 
  gap:12px;
}
</style>
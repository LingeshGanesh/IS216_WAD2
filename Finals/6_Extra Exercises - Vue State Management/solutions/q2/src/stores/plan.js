import { ref, computed } from 'vue'
import { defineStore } from "pinia"

export const usePlanStore = defineStore("plan", () => {

  // states
  const planned = ref([]) // [{ code, title, credits }]

  // getters
  const count = computed( () => {
    return planned.value.length
  })

  const totalCredits = computed( () => {
    // TODO: Part B -- compute the total credits of the planned courses
    return planned.value.reduce((sum, c) => sum + c.credits, 0)
  })
  
  // actions
  function hasCourse(code) {
    return planned.value.some((c) => c.code === code)
  }

  function add(course) {
    // TODO: Part B -- check if the course already exists. If it doesn’t exist, add this course information (object) into the existing list of planned courses (planned state)  
    if (hasCourse(course.code)) return
    planned.value.push({
      code: course.code,
      title: course.title,
      credits: course.credits
    })
  }

  function remove(code) {
    // TODO: Part B -- remove the course from the current planned courses (planned state)
    planned.value = planned.value.filter((c) => c.code !== code)
  }

  function toggle(course) {
    // TODO: Part B -- if the course already exists, remove it from the planned courses. Otherwise, add it to the planned courses.
    if (hasCourse(course.code)) 
      remove(course.code)
    else 
      add(course)
  }

  function clear() {
    planned.value = []
  }

  return { count, totalCredits, hasCourse, add, remove, toggle, clear }

})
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
    return 0
  })
  
  // actions
  function hasCourse(code) {
    return planned.value.some((c) => c.code === code)
  }

  function add(course) {
    // TODO: Part B -- check if the course already exists. If it doesn’t exist, add this course information (object) into the existing list of planned courses (planned state)  
   

  }

  function remove(code) {
    // TODO: Part B -- remove the course from the current planned courses (planned state)
    

  }

  function toggle(course) {
    // TODO: Part B -- if the course already exists, remove it from the planned courses. Otherwise, add it to the planned courses.
   
    
  }

  function clear() {
    planned.value = []
  }

  return { count, totalCredits, hasCourse, add, remove, toggle, clear }

})
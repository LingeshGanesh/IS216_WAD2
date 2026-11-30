<script setup>
import { ref, onMounted } from 'vue'

const taskList = ref([])

const apiUrl = '/tasks.json'
// Part A1:  Write code here
import axios from 'axios'

onMounted(async () => {
  try {
    // async-await or then().catch() syntax
    const response = await axios.get(apiUrl)

    taskList.value = response.data
  } catch (error) {
    console.error(error)
  }
})
</script>

<template>
  <h2>Sample Vue Basics</h2>
  <ul>
    <!-- Part A2: Write code here -->
    <template v-for="(task, index) in taskList" :key="index">
      <li v-if="!task.done">
        {{ task.title }}
      </li>
    </template>
  </ul>
</template>

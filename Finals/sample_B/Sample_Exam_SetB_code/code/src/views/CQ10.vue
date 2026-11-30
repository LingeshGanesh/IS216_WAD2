<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

// const API_URL = 'http://wad2.com/api'
const API_URL = '/CQ10.json'

const students = ref([])

const studentOfTheDay = computed(() => {
   const idx = Math.floor(Math.random() * students.value.length)
   return students.value[idx]

})

onMounted(async () => {
   try {
      const response = await axios.get(API_URL)
      students.value = response.data
   } catch (error) {
      console.error(error)
   }
})
</script>

<template>
   Student of the Day: {{ studentOfTheDay }}
</template>
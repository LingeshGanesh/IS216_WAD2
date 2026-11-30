<script setup>
import { ref, computed } from 'vue'

const number = ref(null)
const fruits = ref(['apple', 'banana', 'pear', 'orange', 'avocado'])

const count = computed(() => {
   return number.value > 4 ? 5 : number.value
})
</script>

<template>

   Enter a number: <input type="number" name="num" v-model="number">

<div v-for="i in count" :key="i"> {{ fruits[i] }}</div>
</template>

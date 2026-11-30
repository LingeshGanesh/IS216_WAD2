<script setup>
import { ref } from 'vue'

const arr = ref([1, 2, 3])

arr.value[0] = 5 / 2
arr.value[arr.value.length - 2] += 5 + '4'
arr.value[2] = arr.value[1] % 2
</script>

<template>
  {{ JSON.stringify(arr) }}
</template>

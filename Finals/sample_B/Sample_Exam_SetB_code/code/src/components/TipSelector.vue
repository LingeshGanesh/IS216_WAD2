<script setup>
import { ref } from 'vue'
const emit = defineEmits(['tip-selected'])
const selectedTip = ref(0)

function selectTip(amount) {
  selectedTip.value = amount
  emit('tip-selected', amount)
}
</script>

<template>
  <button v-for="amount in [0, 2, 5, 10]" :key="amount"
          @click="selectTip(amount)">
    ${{ amount }}
  </button>
  <p v-if="selectedTip >= 5">Thank you for your generosity!</p>
</template>
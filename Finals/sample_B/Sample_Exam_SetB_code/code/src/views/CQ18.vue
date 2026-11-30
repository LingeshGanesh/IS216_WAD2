<script setup>
import {ref} from 'vue'
import TipSelector from '../components/TipSelector.vue'

const orderTotal = ref(10)

function update(tip) {
    orderTotal.value += tip
}

</script>

<template>
  <p>total: {{ orderTotal }}</p>
  
  <TipSelector @tip-selected="update" />
</template>

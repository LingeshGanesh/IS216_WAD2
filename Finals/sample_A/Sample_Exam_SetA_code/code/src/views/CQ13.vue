<script setup>
import { ref } from 'vue'
const aFruit = ref('Banana') 
</script>

<template>
   <ul>
      <li v-if="1 === 1"> Apple </li>
      <li v-else> Orange </li>
      <li v-if="1 == 1"> Pear </li>
      <li> Peach </li>
      <li v-if="aFruit"> {{ aFruit }} </li>
   </ul>
</template>

<script setup>
import { ref } from 'vue'

const text = ref('Change')
const size = ref(10)

function change() {
  text.value = "Over"
  size.value = 20
}

</script>

<template>
  <span :style="{'font-size': size }" @mouseover="change" >
    {{text}}
  </span>
</template>

<script setup>
import { ref, computed } from 'vue'

const idx = ref(0)
const fruits = ref([])

function getIndex() {
   idx.value = fruits.value.length - 1
   return idx.value
}

const index = computed(() => {
   return fruits.value.length - 1
})

</script>

<template>
   Apple <input type="checkbox" value='apple' v-model="fruits">
   Banana <input type="checkbox" value='banana' v-model="fruits">
   Pear <input type="checkbox" value='pear' v-model="fruits">
   <br>

   <p>Last fruit checked: <!-- Add Your Code --> </p>

   1. {{ fruits[idx] }}
   <br><br>

   2. {{ fruits[getIndex()] }}
   <br><br>

   <!-- 3. {{ fruits.value[index] }}
   <br><br> -->

   <!-- 4. {{ fruits[index()] }}
   <br><br> -->

   5. {{ fruits[index] }}

</template>

<script setup>
import { ref, computed} from 'vue'

const choice = ref('JQuery')

const result = computed(() => 
   choice.value == 'Vue' ? 'Great choice' : 'Umm okay'
)



</script>

<template>
  Choose:
  <select v-model='choice'>
    <option value='JQuery'>JQuery</option>
    <option value='Vue'>Vue</option>
    <option value='React'>React</option>
    <option value='Angular'>Angular</option>
  </select>

  <p>{{ result }}</p>

</template>

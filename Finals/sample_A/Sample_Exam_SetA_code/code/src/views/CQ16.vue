<script setup>
import { ref, computed } from 'vue'

const university = ref('SMU')
const school = ref('SCIS')
const message = ref("All's well ends well!")

function getMessage() {
   return message.value
}

const fullname = computed(() => {
   return university.value + ' ' + school.value
})
</script>

<template>
   <!-- Add your code here -->
   <h2>Correct</h2>
   <p>A. Message from {{ fullname }} : {{ message.toUpperCase() }} </p>

   <p>B. Message from {{ fullname }} : {{ getMessage().toUpperCase() }} </p>

   
</template>

<!-- 
   <p>C. Message from {{ fullname() }} : {{ message.toUpperCase() }}</p>

   <p>D. Message from {{ fullname() }} : {{ getMessage().toUpperCase() }}</p>
   <p>E. Message from {{ fullname + ':' + message.toUpperCase() }} </p>

   <p>F. Message from {{ fullname + ':' + getMessage().toUpperCase() }} </p>
 -->
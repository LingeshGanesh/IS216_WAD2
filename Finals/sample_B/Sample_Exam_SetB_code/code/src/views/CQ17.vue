<script setup>
import { ref } from 'vue'

const userAgree = ref(false)
</script>

<template>
   <h3>Service T&Cs</h3>
   <div>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam mollitia
      quos hic minus non odit sunt corporis autem reprehenderit dolores,
      nesciunt nulla suscipit tenetur ex quisquam quae deleniti dolorem
      consectetur!
   </div>
   <label for="chkAgree">
      I agree
      <input type="checkbox" v-model="userAgree">
   </label>

   <div style="text-align:right" v-if="userAgree">
      <hr>
      We will contact you soon
   </div>
</template>

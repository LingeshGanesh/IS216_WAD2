<script setup>
import { computed, onMounted, ref } from 'vue'
import axios from 'axios';

// const url = 'https://eservices.wad2.com.sg/api/exchange_rate';
const url = '/CQ14.json';
const exchgRec = ref({})
const usd = ref(1)

onMounted(async () => {
   try {
      const response = await axios.get(url);
      exchgRec.value = response.data.result.records[0];
   } catch (error) {
      console.error(error);
   }
})

const sgd = computed(() => {
   return exchgRec.value["usd_sgd"] * usd.value
})

</script>

<template>
   USD$ <input v-model="usd"> to $SGD{{ sgd }}
</template>
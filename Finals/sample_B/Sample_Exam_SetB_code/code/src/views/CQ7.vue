<script setup>
const sections = {
   g1: 47,
   g2: 45,
   g3: 49,
}
</script>

<template>
   <div v-for="(x, y, z) of sections"> {{ ++z }}. {{ y }} = {{ x }} </div>
</template>

<script setup>
    import { ref } from 'vue'
    const counter = ref(0) 
</script>

<template>
    <div class="p-5">
        <button v-on:click="counter++"> {{counter}} </button>
        <button v-on:click="counter+=1"> {{counter}} </button>
        <button @click="counter=counter+1"> {{counter}} </button>
    </div>

    <h2>Wrong</h2>
    <div class="p-5">
        <button @click="counter++"> {{this.counter}} </button>
        <button @click="counter++"> {{counter.value}} </button>
        <button v-on:CLICK="counter++"> {{counter}} </button>
        <button @CLICK="counter++"> {{counter}} </button>
    </div>
</template>

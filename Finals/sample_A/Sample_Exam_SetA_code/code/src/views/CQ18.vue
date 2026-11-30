<script setup>
import { computed } from 'vue';

const props = defineProps({

    score: Number

});


const grade = computed(() => {
    if (props.score >= 80) return 'A';
    if (props.score >= 70) return 'B';
    if (props.score >= 60) return 'C';

    return 'F';

});

</script>


<template>

    <p>Grade: {{ grade }}</p>

</template>
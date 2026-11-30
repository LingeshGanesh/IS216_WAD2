<script setup> 

import { ref, computed } from 'vue'
import { useRoute } from 'vue-router' 

const route = useRoute() 

const blogs = [ 

      { id: 1, title: 'happy', description: 'Hello world' }, 

      { id: 2, title: 'sad', description: 'Goodbye world' } 

  ] 

const blog = computed( () => { 

  return blogs.find((blog) => blog.id === Number(route.params.id)) 

}) 
 
</script> 

<template>
    <h1>{{ blog.title }}</h1>
    <p>{{ blog.description }}</p>
</template>
<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/cq6">MS 6</RouterLink>
      <RouterLink to="/cq7">MS 7</RouterLink>
      <RouterLink to="/cq9">FIB 9</RouterLink>
      <RouterLink to="/cq10">MCQ 10</RouterLink>
      <RouterLink to="/cq11">FIB 11</RouterLink>
      <RouterLink to="/cq12">MS 12</RouterLink>
      <RouterLink to="/cq13">MCQ 13</RouterLink>
      <RouterLink to="/cq14">FIB 14</RouterLink>
      <RouterLink to="/cq15">MCQ 15</RouterLink>
      <RouterLink to="/cq16">MS 16</RouterLink>
      <RouterLink to="/cq17">MCQ 17</RouterLink>
    </nav>
    <nav>
      <RouterLink to="/sectiona">A. Vue.js and Axios</RouterLink>
      <RouterLink to="/sectionb1">B1. CSS</RouterLink>
      <RouterLink to="/sectionb2">B2. CSS (Flexbox)</RouterLink>
      <RouterLink to="/sectionc">C. Vue.js Components</RouterLink>
      <RouterLink to="/sectiond">D. Vue.js State Management</RouterLink>

    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
nav {
  margin: 10px px;
  background-color: lightgray;
}

nav a {
  border-left: black solid 1px;
  border-right: black solid 1px;
  padding: 0px 10px;
}

main {
  padding: 10px;
}
</style>

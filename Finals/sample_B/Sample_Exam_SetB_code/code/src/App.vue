<script setup>
import { RouterView, RouterLink } from 'vue-router';
</script>

<template>
  <nav>
    <h1>Set B</h1>
    <ul class="nav p-2">
      <li class="nav-item">
        <RouterLink class="nav-link" active-class="active" to="/q1">
          MS1</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q2">MCQ2</RouterLink>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/CQ3.html" target="_blank">MCQ3</a>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q4">MCQ4</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q5">MS5</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q6">MS6</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q7">MCQ7</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q8">MS8</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q10">FIB10</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q11">MCQ11</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q12">MCQ12</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q13">MS13</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q14">MCQ14</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q15">FIB15</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q17">MS17</RouterLink>
      </li>
        <li class="nav-item">
        <RouterLink class="nav-link" to="/q18">MS18</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/q19/2">FIB19</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/sec_a">SectionA</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/sec_b1">SectionB1</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/sec_b2">SectionB2</RouterLink>
      </li>
       <li class="nav-item">
        <RouterLink class="nav-link" to="/sec_c">SectionC</RouterLink>
      </li>
      <li class="nav-item">
        <RouterLink class="nav-link" to="/sec_d">SectionD</RouterLink>
      </li>
  
    </ul>
  </nav>

  <div class="p-3">
  <RouterView></RouterView>
  </div>
</template>

<style scoped></style>
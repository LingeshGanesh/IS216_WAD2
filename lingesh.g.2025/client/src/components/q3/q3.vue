<!--
  Name: Lingesh S/O Ganesh
  Email: lingesh.g.2025@computing.smu.edu.sg
-->
<script setup>
import { ref, computed } from 'vue'
import workshopData from './data.js'

const workshops = workshopData
const searchQuery = ref('');
const showingEnrolment = ref(false);

</script>
<template>
    <div class="container">
        <div class="app">
            <header class="app-header">
                <h1>FairHub Workshop Finder</h1>
                <p>Search and browse available workshops</p>
            </header>
        </div>
        <div class="search-bar">
            <input v-model="searchQuery" type="text" placeholder="Search by name or track ...">
        </div>
        <div v-if="searchQuery in workshops">
            <p>hhh</p>
        </div>
        <div class="workshop-grid">
            <div v-for="workshop in workshops" class="workshop-card">
                <h3>{{workshop.name}}</h3>
                <p>Track: {{ workshop.track }}</p>
                <p>Level: {{ workshop.level }}</p>
                <p>Date: {{ workshop.date }}</p>
                <div v-if="showingEnrolment">
                    <p v-if="workshop.capacity/2>workshop.enrolled" class="lowEnrolment">Enrolment: {{ workshop.enrolled }}/{{ workshop.capacity }}</p>
                    <p v-else>Enrolment: {{ workshop.enrolled }}/{{ workshop.capacity }}</p>
                </div>
            </div>
        </div>
        <div>
            <input type="checkbox" id="showEnrolment" @click="showingEnrolment = !showingEnrolment">
            <label for="showEnrolment">Show enrolment details</label>
        </div>
    </div>
</template>

<style scoped>
.app {
    max-width: 960px;
    margin: 0 auto;
    padding: 24px;
    font-family: sans-serif;
    font-size: 1em;
}

.app-header {
    background-color: #1a3c5e;
    color: white;
    padding: 24px;
    border-radius: 8px;
    margin-bottom: 20px;
}

.app-header h1 {
    margin: 0 0 4px;
}

.app-header p {
    margin: 0;
    opacity: 0.8;
}

.search-bar {
    margin-bottom: 20px;
}

.search-bar input {
    width: 100%;
    padding: 10px 14px;
    font-size: 1em;
    border: 1px solid #ccc;
    border-radius: 6px;
    box-sizing: border-box;
}

.workshop-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 20px;
}

.workshop-card {
    background: #fff;
    border: 1px solid #d6e4f0;
    border-radius: 8px;
    padding: 16px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

.workshop-card h3 {
    color: #1a3c5e;
    margin: 0 0 8px;
}

.workshop-card p {
    margin: 4px 0;
    font-size: 0.9em;
    color: #555;
}

.no-results {
    text-align: left;
    color: #888;
    font-size: 1.1em;
}

.lowEnrolment {
    background-color: #f3f3d1;
    font-style: italic;
}
</style>
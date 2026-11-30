<script setup>
import { ref, computed } from "vue";
import MovieCard from "../components/MovieCard.vue";

const genre = ref("All");

const movies = ref([
  { id: 1, title: "Sky Warriors", genre: "Action", rating: 8 },
  { id: 2, title: "Laugh Factory", genre: "Comedy", rating: 7 },
  { id: 3, title: "Broken Promises", genre: "Drama", rating: 9 },
  { id: 4, title: "Neo Galaxy", genre: "Sci-Fi", rating: 8 },
  { id: 5, title: "Fast Chase", genre: "Action", rating: 6 }
]);

const filteredMovies = computed(() => {
  // TODO: Part D - implement the computed property that filters the movies based on the selected genre
  
})
</script>

<template>
  <div style="padding:16px;">
    <h2>Movies</h2>

    <label>
      Filter by genre:
      <select v-model="genre">
        <option>All</option>
        <option>Action</option>
        <option>Comedy</option>
        <option>Drama</option>
        <option>Sci-Fi</option>
      </select>
    </label>

    <!-- TODO: Part B - Add Code Here to display the Movies (use MovieCard component)-->

    <!-- TODO: Part D - Modify your code to display only the movies filtered by genere -->
    <div class="movie-card">
      <MovieCard :movie='{ id: 1, title: "Sky Warriors", genre: "Action", rating: 8 }' />
    </div>
  </div>
</template>

<style scoped>
.movie-card {
  margin-top: 16px; 
  display:grid; 
  grid-template-columns: repeat(3, 1fr); 
  gap:12px;
}
</style>
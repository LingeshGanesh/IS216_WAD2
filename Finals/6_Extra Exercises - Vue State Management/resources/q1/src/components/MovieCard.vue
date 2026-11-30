<script setup>
import { useFavoritesStore } from "../stores/favorites";
const favorites = useFavoritesStore();

defineProps({
  movie: { type: Object, required: true }
});
</script>

<template>
  <div style="border:1px solid #ddd; padding:12px; border-radius:8px;">
    <h3 style="margin:0 0 8px 0;">{{ movie.title }}</h3>
    <p style="margin:0;">Genre: {{ movie.genre }}</p>
    <p style="margin:0 0 12px 0;">Rating: {{ movie.rating }}/10</p>

    <button @click="favorites.add(movie)">
     Add to Favorites
    </button>
     <button @click="favorites.remove(movie.id)">
      Remove from Favorites
    </button>
  </div>
</template>
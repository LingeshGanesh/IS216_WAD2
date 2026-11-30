<script setup>
import { useFavoritesStore } from "../stores/favorites"

const favorites = useFavoritesStore()
</script>

<template>
  <nav>
    <strong>MiniMovie</strong>

    <RouterLink to="/movies">Movies</RouterLink>
    <RouterLink to="/favorites">Favorites ({{ favorites.count }})</RouterLink>
  </nav>
</template>

<style scoped>

nav {
  display:flex; 
  gap:16px; 
  padding:12px; 
  border-bottom:1px solid #ddd;
}

</style>
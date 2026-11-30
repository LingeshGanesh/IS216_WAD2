<script setup>
import { useFavoritesStore } from "../stores/favorites";
const favorites = useFavoritesStore();
</script>

<template>
  <div style="padding:16px;">
    <h2>My Favorites</h2>

    <!-- TODO: Part C - implement the UI functionality that displays:
          - a list of favorite movies
          - the averageRating getter
          - a “Clear All” button that calls clearAll()
        Hint: use the states, getters, actions of favorites store implemented in Part A
    -->
    <p v-if="favorites.count === 0">No favorites yet.</p>

    <div v-else>
      <p><strong>Total favorites:</strong> 1 </p>
      <p><strong>Average rating:</strong> 8 </p>

      <button>Clear All</button>

      <ul style="margin-top: 12px;">
        <li>
          Sky Warriors (Action) — 8/10
          <button style="margin-left: 8px;">
            Remove
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>
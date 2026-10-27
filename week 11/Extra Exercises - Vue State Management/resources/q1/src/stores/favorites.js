import { ref, computed } from "vue"
import { defineStore } from "pinia"

// TODO: Part A - implement the favorites store
export const useFavoritesStore = defineStore("favorites", () => {

  // states 
  const favorites = ref([]) // [{ id, title, genre, rating }]

  // getters
  const count = computed(() => favorites.value.length)

  const averageRating = computed( () => {

    // TODO compute average rating  of your favorite movies
    
  })

  // actions
  function isFavorite(movieId) {
    // TODO
    
  }

  function add(movie) {
    // TODO
   
  }

  function remove(movieId) {
    // TODO
   
  }

  function clearAll() {
    // TODO
    
  }

  return { favorites, count, averageRating, isFavorite, add, remove, clearAll  }

})
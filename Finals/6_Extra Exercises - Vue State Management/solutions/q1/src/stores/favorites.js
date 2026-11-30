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
    if (favorites.value.length === 0) return 0
    const sum = favorites.value.reduce((total, m) => total + m.rating, 0)
    return sum / favorites.value.length
  })

  // actions
  function isFavorite(movieId) {
    // TODO
    return favorites.value.some((m) => m.id === movieId)
  }

  function add(movie) {
    // TODO
    if (isFavorite(movie.id)) return

    favorites.value.push({
      id: movie.id,
      title: movie.title,
      genre: movie.genre,
      rating: movie.rating
    })
  }

  function remove(movieId) {
    // TODO
    favorites.value = favorites.value.filter((m) => m.id !== movieId)
  }

  function clearAll() {
    // TODO
    favorites.value = []
  }

  return { favorites, count, averageRating, isFavorite, add, remove, clearAll  }

})
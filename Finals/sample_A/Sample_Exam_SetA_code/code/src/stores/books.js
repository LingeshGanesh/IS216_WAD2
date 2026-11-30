import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useBooksStore = defineStore('books', () => {
  // Part D1 TODO 1 – define the states (Requirement 1)
  const books = ref([])
  const query = ref('')
  const sortKey = ref('title')

  // getters
  const filteredBooks = computed(() => {
    const q = query.value.trim().toLowerCase()
    let list = books.value

    // Part D1 TODO 1 – filter book list by query (title or author) - Requirement 2a
    if (q) {
      list = list.filter((book) => {
        const title = book.title.toLowerCase()
        const author = book.author.toLowerCase()
        return title.includes(q) || author.includes(q)
      })
    }

    /* Part D1 TODO 2 – sort book list by title (ascending order) 
                                        or year (descending order) – Requirement 2b
    */
    if (sortKey.value == 'title') {
      list.sort((a, b) => a.title.localeCompare(b.title))
    } else {
      list.sort((a, b) => Number(b.year) - Number(a.year))
    }

    return list
  })

  // actions
  function setQuery(q) {
    query.value = q
  }
  function setSort(key) {
    sortKey.value = key
  }

  function fetchBooks() {
    // instead of async call, use a pre-defined book list for simplicity
    books.value = [
      { id: 1, title: 'Vue.js in Action', author: 'Alice', year: 2021 },
      { id: 2, title: 'Beginning Node.js', author: 'Bob', year: 2024 },
      { id: 3, title: 'Learning Web Design', author: 'Candy', year: 2017 },
      { id: 4, title: 'HTML and CSS', author: 'Don', year: 2011 },
    ]
  }

  return { books, fetchBooks, setQuery, setSort, filteredBooks }
})

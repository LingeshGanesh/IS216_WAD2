<script setup>
import { onMounted } from "vue";

// Part D2 TODO 1 - import books store and initialize the books when the component is mounted (Requirement 1)
import { useBooksStore } from "../stores/books";
const booksStore = useBooksStore();
onMounted(() => {
  if (booksStore.books.length === 0) {
    booksStore.fetchBooks();
  }
});
</script>

<template>
  <div style="padding:16px;">
    <h2>Books</h2>

    <div>
      <!-- search query -->
      <input style="margin-right:12px;" @input="booksStore.setQuery($event.target.value)"
        placeholder="Search title/author..."
      />
      <!-- sort dropdown menu -->
      <select @change="booksStore.setSort($event.target.value)">
        <option value="title">Title</option>
        <option value="year">Year</option>
      </select>

    </div>

    <hr />

    <div>
      <!-- Part D2 TODO 2 - display the books filtered by title or author, sorted by title or year (Requirement 4) -->
      <ul>    
        <li v-for="book in booksStore.filteredBooks" :key="book.id">
          <strong>{{ book.title }}</strong>
          <span> — {{ book.author }}</span>
          <span> ({{ book.year }})</span>
        </li>
      </ul>
    </div>
  </div>
</template>
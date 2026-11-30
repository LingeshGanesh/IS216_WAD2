<script setup>
/*
Requirements
1.	Maintain books as an array state in the parent:
    •	Each book object: { id, title, category }
    •	id can be generated using Date.now() or any other means
2.	Handle add-book event:
    •	add a new book to the list
    •	then save to localStorage
3.	Each displayed book has a Mark as Read button. When this button is clicked:
    •	removes that book from the list
    •	then save to localStorage
4.	Persist using the given localStorage key "reading_list":
    •	This localStorage should be loaded when the component is mounted 

*/
import { ref, onMounted } from "vue";
import BookForm from "../components/BookForm.vue";

const STORAGE_KEY = "reading_list";

const categories = ["Fiction", "Non-fiction", "Software Engineering", "AI", "Other"];
const books = ref([]);

// Part C2 TODO 1 - load books from localStorage on mounted (Requirement 2)
onMounted(() => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        books.value = Array.isArray(parsed) ? parsed : [];
    } catch {
        books.value = [];
    }
});

function saveBooks() {
    // Part C2 TODO 2 - save books to localStorage (Requirement 3)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books.value));
}

function onAddBook(payload) {
    // payload = { title, category }

    // Part C2 TODO 3 - create new book object { id, title, category } and update books. Also update localStorage (Requirements 1 and 3)
    const newBook = {
        id: Date.now(),
        title: payload.title,
        category: payload.category
    };
    books.value.push(newBook);

    // save
    saveBooks();
}

function markAsRead(id) {
    // Part C2 TODO 4 - remove book with matching id and update localStorage (Requirement 4)
    books.value = books.value.filter((b) => b.id !== id);

    // save
    saveBooks();

}
</script>

<template>
    <div class="container mt-3">
        <h2>My Reading List</h2>

        <BookForm :categories="categories" @add-book="onAddBook" />

        <hr />

        <!-- show "No books yet." when list is empty -->
        <p v-if="books.length === 0">No books yet.</p>

        <!-- display books -->
        <!-- Each item must show title + category and have a "Mark as Read" button -->
        <ul v-else class="list-group">
            <li v-for="b in books" :key="b.id"
                class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <strong>{{ b.title }}</strong>
                    <span class="text-muted"> ({{ b.category }})</span>
                </div>

                <button class="btn btn-sm btn-success" @click="markAsRead(b.id)">
                    Mark as Read
                </button>
            </li>
        </ul>
    </div>
</template>

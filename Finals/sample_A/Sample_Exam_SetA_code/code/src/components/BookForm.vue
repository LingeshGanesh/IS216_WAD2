<script setup>
/*
    Requirements
    1. Declare props: categories (Array of strings)
    2. Declare emits: add-book
    3. When the button is clicked, emit add-book with { title, category }
    4. Clear the title field after emitting
    5. Basic validation: do not emit if title is empty
*/
import { ref } from "vue";

const title = ref("");
const category = ref("");

// Part C1: define props to receive categories (Requirement 1)
const props = defineProps({
    categories: {
        type: Array,
        required: true
    }
});
// const props = defineProps(['categories']) // also accepted

// Part C1: TODO 2 - define emits: add-book (Requirement 2)
const emit = defineEmits(["add-book"]);


function submit() {
    /* Part C1: TODO 4 to implement Requirement 4
        - validate that title is not empty
        - emit add-book with { title, category }
        - clear title
    */
    if (!title.value.trim()) return;

    // emit payload
    emit("add-book", {
        title: title.value.trim(),
        category: category.value
    });

    // clear title
    title.value = "";

}
</script>

<template>
    <div class="card p-3">
        <h4>Add a Book</h4>

        <div class="mb-2">
            <label class="form-label">Title</label>
            <input class="form-control" v-model="title" placeholder="e.g., Clean Code" />
        </div>

        <div class="mb-3">
            <label class="form-label">Category</label>

            <!-- Part C1 TODO 3 - implement category dropdown (Requirement 3) -->
            <!-- <select class="form-select"> -->
            <select class="form-select" v-model="category">
                <!-- render options from categories prop -->
                <option v-for="c in categories" :key="c" :value="c">
                    {{ c }}
                </option>
            </select>
        </div>

        <button class="btn btn-primary" @click="submit">Add to Reading List</button>
    </div>
</template>
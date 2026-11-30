<script setup>
import { ref } from 'vue'
import EditableItem from '@/components/EditableItem.vue'

const userInput = ref("")

// Model each item as label + checkbox state
const items = ref([
  { text: "Notebook", checked: false },
  { text: "Jello", checked: false },
  { text: "Spinach", checked: false },
  { text: "Cake", checked: false },
])


function addItem() {
    // TODO 1: add the new item to items (Requirement 1)
    console.log(userInput.value)
    if(userInput.value)
        items.value.push({ text: userInput.value, checked: false })

    userInput.value = ""
    //console.log(items.value)

}

function removeItems() {
  // TODO 2: remove the checked items from items (Requirement 2)

  // return items that is not checked
  items.value = items.value.filter((item) => !item.checked)
  
}

// import ConfirmDialog from '@/components/ConfirmDialog.vue'
// const openClearAll = ref(false)
// function clearAll() {
//     items.value = []
// }


</script>


<template>
    <h1>Shopping List</h1>
    <p>Get it done today</p>

    <div>
      <input v-model="userInput" @keydown.enter="addItem" type="text" placeholder="enter items" />
      <button type="button" @click="addItem">Enter</button>
    </div>

    <ul style="margin-top:10px;">
      <EditableItem
        v-for="(item, idx) in items"
        :key="idx"
        :item="item"
        @update-text="(newText) => (item.text = newText)"
      />
      
    </ul>

    <div>
      <button type="button" @click="removeItems"> Remove Items </button>
      <!-- <button type="button" @click="openClearAll = true">Clear All</button> -->
    </div>

    <!-- ClearAll Confirmation Dialog -->
    <!-- TODO 5: use ConfirmDialog component 
              to ask the user for confirmation to clear all items 
              and clear the items if the user confirms -->
    <!-- <ConfirmDialog
      :open="openClearAll"

      @cancel="openClearAll = false"
      @confirm="clearAll"
    /> -->
</template>


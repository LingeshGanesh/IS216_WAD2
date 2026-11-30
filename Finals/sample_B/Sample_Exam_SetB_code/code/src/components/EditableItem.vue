<script setup>
import { ref } from "vue"

// TODO 1: define the necessary prop (Requirement 1)
const props = defineProps({
  item: { type: Object, required: true }
})

const emit = defineEmits(["update-text"])

const isEditing = ref(false)
const draft = ref(props.item.text)

function save() {
    // TODO 2: implement the function (Requirement 3)
    //      to update the new text
    emit("update-text", draft)
    isEditing.value = false
}

function cancel() {
    // TODO 3: implement the function (Requirement 4)
    //      to show the original text (before the user edits)

    draft.value = props.item.text
    isEditing.value = false
}
</script>

<template>
  <li>
     
    <template v-if="isEditing">
      <input  type="text" v-model="draft" />
      <button type="button" @click="save">Save</button>
      <button type="button" @click="cancel">Cancel</button>
    </template>
    <!-- TODO 4: modify the template code (Requirement 2)
                    to allow editing of the text -->
    <template v-else>
      {{ item.text }}
      <input type="checkbox" v-model="item.checked" />
      <button style="margin-left:5px;" type="button" @click="isEditing=true">Edit</button>
    </template>
  </li>
</template>

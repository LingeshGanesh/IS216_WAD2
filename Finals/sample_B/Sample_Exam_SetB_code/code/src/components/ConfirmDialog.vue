<script setup>
defineProps({
  open: { type: Boolean, default: false }
})

defineEmits(["confirm", "cancel"])
</script>

<template>
  <div v-if="open">
    <div>
      <h3 class="title">Confirm</h3>
      <p class="message">Are you sure?</p>
      <div>
        <button type="button" @click="$emit('cancel')">Cancel</button>
        <button type="button" @click="$emit('confirm')">
          Confirm
        </button>
      </div>
    </div>
  </div>
</template>

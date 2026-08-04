<template>
  <svg v-if="checked" width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="9" fill="#dcfce7" />
    <path d="M6 10.5l3 3 5-6" stroke="#22c55e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <svg v-else width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M6 6l8 8M14 6l-8 8" stroke="#d1d5db" stroke-width="1.8" stroke-linecap="round" />
  </svg>
</template>

<script setup>
defineProps({
  checked: Boolean,
})
</script>
<template>
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="2" y="7" width="12" height="8" rx="1.5" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" />
    <path d="M5 7V5a3 3 0 016 0v2" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" stroke-linecap="round" />
    <circle cx="8" cy="11" r="1" :fill="active ? 'white' : '#707070'" />
  </svg>
</template>

<script setup>
defineProps({
  active: Boolean,
})
</script>
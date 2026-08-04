<template>
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <ellipse cx="8" cy="4.5" rx="5" ry="2" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" />
    <path d="M3 4.5v3c0 1.105 2.239 2 5 2s5-.895 5-2v-3" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" />
    <path d="M3 7.5v3c0 1.105 2.239 2 5 2s5-.895 5-2v-3" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" />
  </svg>
</template>

<script setup>
defineProps({
  active: Boolean,
})
</script>
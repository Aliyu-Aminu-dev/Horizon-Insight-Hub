<template>
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="6" cy="5" r="2.5" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" />
    <path d="M1.5 13C1.5 10.515 3.515 8.5 6 8.5s4.5 2.015 4.5 4.5" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" stroke-linecap="round" />
    <circle cx="11.5" cy="5.5" r="2" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" />
    <path d="M13.5 13C13.5 11.343 12.657 9.882 11.38 9.078" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" stroke-linecap="round" />
  </svg>
</template>

<script setup>
defineProps({
  active: Boolean,
})
</script>
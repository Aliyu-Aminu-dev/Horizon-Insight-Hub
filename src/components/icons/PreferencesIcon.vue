<template>
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="3" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" />
    <path d="M8 1v2M8 13v2M1 8h2M13 8h2M2.929 2.929l1.414 1.414M11.657 11.657l1.414 1.414M2.929 13.071l1.414-1.414M11.657 4.343l1.414-1.414" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" stroke-linecap="round" />
  </svg>
</template>

<script setup>
defineProps({
  active: Boolean,
})
</script>
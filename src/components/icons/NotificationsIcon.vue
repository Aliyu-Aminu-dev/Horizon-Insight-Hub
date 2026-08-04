<template>
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6V9.5L2 11v.5h12V11l-1.5-1.5V6C12.5 3.515 10.485 1.5 8 1.5z" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" stroke-linejoin="round" />
    <path d="M6.5 11.5C6.5 12.328 7.172 13 8 13s1.5-.672 1.5-1.5" :stroke="active ? 'white' : '#707070'" stroke-width="1.4" />
  </svg>
</template>

<script setup>
defineProps({
  active: Boolean,
})
</script>
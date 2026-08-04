<template>
  <button
    type="button"
    @click="$emit('update:on', !on)"
    :style="toggleStyle"
  >
    <div style="width: 22px; height: 22px; border-radius: 50%; background: white; box-shadow: 0 1px 3px rgba(0,0,0,0.15)" />
  </button>
</template>

<script setup>
const props = defineProps({
  on: Boolean,
})

defineEmits(['update:on'])

const toggleStyle = {
  width: '48px',
  height: '28px',
  borderRadius: '14px',
  background: props.on ? '#1222c7' : '#d1d5db',
  border: 'none',
  cursor: 'pointer',
  padding: '3px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: props.on ? 'flex-end' : 'flex-start',
  transition: 'background 0.2s',
  flexShrink: 0,
}
</script>
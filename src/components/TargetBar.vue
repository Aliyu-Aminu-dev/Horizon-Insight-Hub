<template>
  <div style="display: flex; align-items: center; gap: 8px">
    <div style="width: 80px; height: 6px; background: #f3f4f6; border-radius: 3px; overflow: hidden">
      <div
        :style="{
          width: `${Math.min(pct, 100)}%`,
          height: '100%',
          background: pct >= 100 ? '#22c55e' : pct >= 80 ? '#f59e0b' : '#ef4444',
          borderRadius: '3px',
          transition: 'all 0.3s ease',
        }"
      />
    </div>
    <span
      :style="{
        fontSize: '12px',
        fontWeight: 600,
        color: pct >= 100 ? '#22c55e' : pct >= 80 ? '#f59e0b' : '#ef4444',
        minWidth: '45px',
      }"
    >
      {{ pct.toFixed(1) }}%
    </span>
  </div>
</template>

<script setup>
defineProps({
  pct: {
    type: Number,
    required: true,
  },
  up: {
    type: Boolean,
    default: false,
  },
})
</script>

<style scoped>
/* Smooth transitions */
</style>
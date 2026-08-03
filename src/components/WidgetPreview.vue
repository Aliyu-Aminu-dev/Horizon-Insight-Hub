<template>
  <div
    class="bg-white border border-gray-200 rounded-lg p-4 min-h-40 flex flex-col relative cursor-grab shadow-sm hover:shadow-md transition-all duration-200"
    :style="{ gridColumn: `span ${widget.colSpan}` }"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
  >
    <!-- Remove Button -->
    <button
      @click="$emit('remove')"
      class="absolute top-2 right-2 transition-all duration-200"
      :style="getRemoveButtonStyle()"
    >
      ×
    </button>

    <!-- Title -->
    <div class="font-semibold text-sm text-gray-900 mb-2">
      {{ widget.title }}
    </div>

    <!-- Preview Content -->
    <div class="flex-1 flex flex-col items-center justify-center text-gray-400">
      <span class="text-4xl mb-2">{{ getIcon(widget.type) }}</span>
      <span class="text-sm text-center">{{ widget.type }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  widget: {
    type: Object,
    required: true,
    validator: (value) => {
      return (
        value.id &&
        value.type &&
        value.title &&
        typeof value.colSpan === 'number'
      )
    },
  },
})

defineEmits(['remove'])

const hovered = ref(false)

const getRemoveButtonStyle = () => ({
  background: hovered.value ? '#fee2e2' : 'transparent',
  border: 'none',
  cursor: 'pointer',
  color: hovered.value ? '#ef4444' : '#d1d5db',
  fontSize: '24px',
  padding: '4px',
  borderRadius: '4px',
  lineHeight: 1,
  transition: 'all 0.2s',
  width: '32px',
  height: '32px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

const getIcon = (type) => {
  const icons = {
    'KPI Card': '▦',
    'Line Chart': '↗',
    'Bar Chart': '▐',
    'Pie / Donut': '◑',
    'Table': '⊞',
    'Gauge': '◔',
    'Heatmap': '⊞',
    'Text Block': 'T',
  }
  return icons[type] || '?'
}
</script>

<style scoped>
div:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
</style>
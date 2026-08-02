<template>
  <div class="h-screen flex flex-col">
    <!-- Builder Header -->
    <div class="bg-dark-card border-b border-dark-border px-8 py-4 flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-white">Dashboard Builder</h1>
        <p class="text-gray-400 text-sm">Drag and drop widgets to build your dashboard</p>
      </div>
      <div class="flex gap-3">
        <button class="px-4 py-2 border border-dark-border rounded-lg text-gray-300 hover:bg-dark-bg transition">
          Preview
        </button>
        <button class="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition flex items-center gap-2">
          <Check class="w-4 h-4" />
          Save
        </button>
      </div>
    </div>

    <!-- Builder Canvas -->
    <div class="flex-1 flex overflow-hidden">
      <!-- Sidebar with widgets -->
      <div class="w-64 bg-dark-card border-r border-dark-border p-4 overflow-y-auto">
        <h3 class="text-white font-semibold mb-4">Widgets</h3>
        <div class="space-y-2">
          <widget-item
            v-for="widget in availableWidgets"
            :key="widget.id"
            :widget="widget"
          />
        </div>
      </div>

      <!-- Canvas -->
      <div class="flex-1 bg-dark-bg p-8 overflow-auto">
        <div class="bg-dark-card border border-dashed border-dark-border rounded-lg p-8 min-h-96 flex items-center justify-center text-gray-500">
          Drag widgets here to build your dashboard
        </div>
      </div>

      <!-- Properties Panel -->
      <div class="w-80 bg-dark-card border-l border-dark-border p-4 overflow-y-auto">
        <h3 class="text-white font-semibold mb-4">Properties</h3>
        <p class="text-gray-400 text-sm">Select a widget to edit its properties</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Check } from 'lucide-vue-next'
import WidgetItem from '@/components/WidgetItem.vue'

const availableWidgets = ref([
  { id: 1, name: 'Line Chart', icon: 'LineChart', category: 'Charts' },
  { id: 2, name: 'Bar Chart', icon: 'BarChart3', category: 'Charts' },
  { id: 3, name: 'Pie Chart', icon: 'PieChart', category: 'Charts' },
  { id: 4, name: 'Metric', icon: 'Gauge', category: 'Components' },
  { id: 5, name: 'Table', icon: 'Table', category: 'Components' },
  { id: 6, name: 'Text', icon: 'Type', category: 'Components' }
])
</script>
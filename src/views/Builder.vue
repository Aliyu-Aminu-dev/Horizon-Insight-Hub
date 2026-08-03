<template>
  <div style="display: flex; height: 100%; font-family: 'Plus Jakarta Sans', sans-serif; background: white">
    <!-- Widget Library Sidebar -->
    <aside
      style="width: 220px; background: white; border-right: 1px solid #e5e7eb; display: flex; flex-direction: column; flex-shrink: 0; box-shadow: inset -1px 0 0 rgba(0,0,0,0.05)"
    >
      <div style="padding: 16px 16px 12px; font-weight: 700; font-size: 14px; color: #080c18">
        Widget Library
      </div>

      <!-- Search -->
      <div style="padding: 0 12px 12px; position: relative">
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          style="position: absolute; left: 22px; top: 50%; transform: translateY(-50%); color: #ababab"
        >
          <circle cx="6" cy="6" r="4.5" stroke="currentColor" stroke-width="1.2" />
          <path d="M10 10L13 13" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
        </svg>
        <input
          v-model="search"
          type="text"
          placeholder="Search widgets..."
          style="width: 100%; height: 32px; border-radius: 6px; border: 1px solid #e5e7eb; padding: 0 10px 0 28px; font-size: 12px; font-family: 'Plus Jakarta Sans', sans-serif; outline: none; background: #f7f8fc"
        />
      </div>

      <div
        style="padding: 0 12px 8px; font-size: 11px; font-weight: 700; color: #707070; letter-spacing: 0.08em"
      >
        CHARTS & VISUALIZATIONS
      </div>

      <!-- Widget List -->
      <div style="flex: 1; overflow-y: auto; padding: 0 8px 16px">
        <button
          v-for="widget in filteredWidgets"
          :key="widget.type"
          @click="addWidget(widget.type)"
          @mouseenter="(e) => (e.currentTarget.style.background = '#f3f4f6')"
          @mouseleave="(e) => (e.currentTarget.style.background = 'none')"
          style="display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 8px; background: none; border: none; border-radius: 6px; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; color: #080c18; text-align: left; margin-bottom: 2px; transition: background 0.15s"
        >
          <span
            style="width: 28px; height: 28px; border-radius: 6px; background: #eef0fd; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #1222c7; flex-shrink: 0"
          >
            {{ widget.icon }}
          </span>
          <span>{{ widget.type }}</span>
        </button>
      </div>
    </aside>

    <!-- Canvas -->
    <div style="flex: 1; display: flex; flex-direction: column; overflow: hidden">
      <!-- Builder Toolbar -->
      <div
        style="background: white; border-bottom: 1px solid #e5e7eb; padding: 12px 20px; display: flex; align-items: center; gap: 12px"
      >
        <input
          v-model="dashTitle"
          type="text"
          style="font-weight: 700; font-size: 18px; color: #080c18; border: none; outline: none; background: transparent; font-family: 'Plus Jakarta Sans', sans-serif; flex: 1"
        />
        <span style="font-size: 12px; color: #ababab">
          {{ saved ? '✓ Saved' : '○ Unsaved changes' }}
        </span>
        <button
          @click="saveDashboard"
          style="padding: 8px 16px; border: 1px solid #e5e7eb; border-radius: 8px; background: white; font-size: 13px; font-weight: 600; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; color: #080c18; transition: all 0.2s"
          @mouseenter="(e) => (e.currentTarget.style.background = '#f3f4f6')"
          @mouseleave="(e) => (e.currentTarget.style.background = 'white')"
        >
          Save Dashboard
        </button>
        <button
          @click="preview = !preview"
          style="display: flex; align-items: center; gap: 6px; padding: 8px 16px; background: #1222c7; border: none; border-radius: 8px; color: white; font-size: 13px; font-weight: 600; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif"
        >
          <span style="font-size: 14px">◉</span> {{ preview ? 'Edit' : 'Preview' }}
        </button>
      </div>

      <!-- Dashboard Subtitle -->
      <div style="padding: 8px 20px 0; font-weight: 400; font-size: 13px; color: #707070">
        Deep-dive analytics • cohort analysis • attribution
      </div>

      <!-- Canvas Area -->
      <div
        style="flex: 1; overflow-y: auto; padding: 20px; background: #fafbfc"
        @dragover.prevent="dragOver = true"
        @dragleave="dragOver = false"
        @drop.prevent="dragOver = false"
      >
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; align-items: start">
          <!-- Widgets -->
          <widget-preview
            v-for="widget in widgets"
            :key="widget.id"
            :widget="widget"
            @remove="removeWidget(widget.id)"
          />

          <!-- Add Widget Drop Zone -->
          <div
            @click="addWidget('KPI Card')"
            :style="{
              border: `2px dashed ${dragOver ? '#1222c7' : '#d1d5db'}`,
              borderRadius: '8px',
              minHeight: '160px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: dragOver ? '#1222c7' : '#ababab',
              background: dragOver ? '#eef0fd' : 'transparent',
              transition: 'all 0.15s',
            }"
          >
            <span style="font-size: 28px; margin-bottom: 6px">+</span>
            <span style="font-size: 13px; font-weight: 500">Add Widget</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import WidgetPreview from '@/components/WidgetPreview.vue'

const widgets = ref([
  {
    id: 'w1',
    type: 'KPI Card',
    title: 'Revenue This Month',
    col: 0,
    row: 0,
    colSpan: 1,
  },
  {
    id: 'w2',
    type: 'Line Chart',
    title: 'Trend Analysis',
    col: 1,
    row: 0,
    colSpan: 2,
  },
  {
    id: 'w3',
    type: 'Pie / Donut',
    title: 'Traffic Sources',
    col: 3,
    row: 0,
    colSpan: 1,
  },
])

const search = ref('')
const dashTitle = ref('Untitled Dashboard')
const saved = ref(false)
const preview = ref(false)
const dragOver = ref(false)

const widgetLibrary = [
  { type: 'KPI Card', icon: '▦', preview: 'KPI Card' },
  { type: 'Line Chart', icon: '↗', preview: 'Line Chart' },
  { type: 'Bar Chart', icon: '▐', preview: 'Bar Chart' },
  { type: 'Pie / Donut', icon: '◑', preview: 'Pie / Donut' },
  { type: 'Table', icon: '⊞', preview: 'Table' },
  { type: 'Gauge', icon: '◔', preview: 'Gauge' },
  { type: 'Heatmap', icon: '⊞', preview: 'Heatmap' },
  { type: 'Text Block', icon: 'T', preview: 'Text Block' },
]

const filteredWidgets = computed(() => {
  return widgetLibrary.filter((w) =>
    w.type.toLowerCase().includes(search.value.toLowerCase())
  )
})

const widgetTitles = {
  'KPI Card': 'New KPI',
  'Line Chart': 'Line Chart',
  'Bar Chart': 'Bar Chart',
  'Pie / Donut': 'Pie Chart',
  'Table': 'Data Table',
  'Gauge': 'Gauge',
  'Heatmap': 'Heatmap',
  'Text Block': 'Text',
}

const addWidget = (type) => {
  const colSpan = ['Line Chart', 'Bar Chart'].includes(type) ? 2 : 1
  widgets.value.push({
    id: `w${Date.now()}`,
    type,
    title: widgetTitles[type] || 'New Widget',
    col: 0,
    row: widgets.value.length,
    colSpan,
  })
  saved.value = false
}

const removeWidget = (id) => {
  widgets.value = widgets.value.filter((w) => w.id !== id)
  saved.value = false
}

const saveDashboard = () => {
  saved.value = true
  setTimeout(() => {
    saved.value = false
  }, 2000)
}
</script>

<style scoped>
/* Smooth transitions */
</style>
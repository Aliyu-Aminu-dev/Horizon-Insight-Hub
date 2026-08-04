<template>
  <div style="background: white; border-radius: 12px; border: 1px solid #f3f4f6; padding: 28px">
    <div style="display: flex; flex-direction: column; gap: 12px">
      <div
        v-for="source in sources"
        :key="source.id"
        style="border: 1px solid #e5e7eb; border-radius: 10px; padding: 18px 20px; display: flex; align-items: center; gap: 16px"
      >
        <div style="width: 40px; height: 40px; border-radius: 10px; background: #f8f9fa; border: 1px solid #e5e7eb; flex-shrink: 0" />
        <div style="flex: 1; min-width: 0">
          <p style="font-weight: 600; font-size: 15px; color: #080c18; margin: 0 0 4px">
            {{ source.name }}
          </p>
          <p style="font-weight: 400; font-size: 12px; color: #9ca3af; margin: 0">
            <span :style="{ display: 'inline-block', width: '7px', height: '7px', borderRadius: '50%', background: statusDot[source.status], marginRight: '5px', verticalAlign: 'middle' }" />
            {{ source.metric }} · {{ source.lastSync }}
          </p>
        </div>
        <button style="height: 34px; padding: 0 16px; background: #1222c7; border-radius: 7px; border: none; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 600; font-size: 13px; color: white">
          Settings
        </button>
        <button
          @click="handleSync(source.id)"
          :disabled="syncing === source.id"
          :class="['sync-btn', { syncing: syncing === source.id }]"
        >
          <svg v-if="syncing === source.id" width="13" height="13" viewBox="0 0 13 13" fill="none" style="animation: spin 1s linear infinite">
            <path d="M12 6.5A5.5 5.5 0 112.5 2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
            <path d="M2.5 0v3h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          {{ syncing === source.id ? 'Syncing…' : 'Sync' }}
        </button>
      </div>

      <button style="border: 1.5px dashed #d1d5db; border-radius: 10px; padding: 18px; background: none; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 600; font-size: 14px; color: #6b7280; display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 4px; transition: background 0.2s" @mouseover="$event.target.style.background = '#f9fafb'" @mouseleave="$event.target.style.background = 'none'">
        <span style="font-size: 18px; line-height: 1">+</span> Connect New Data Source
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const sources = ref([
  { id: 1, name: 'Salesforce CRM', metric: '124,820', lastSync: 'Last sync 10m ago', status: 'green' },
  { id: 2, name: 'Google Analytics 4', metric: '2.1M events', lastSync: 'Last sync 1h ago', status: 'yellow' },
  { id: 3, name: 'HubSpot', metric: '48,200', lastSync: 'Last sync 3h ago', status: 'red' },
  { id: 4, name: 'Stripe', metric: '18,340', lastSync: 'Last sync 5m ago', status: 'green' },
  { id: 5, name: 'PostgreSQL (Main DB)', metric: '1.2M rows', lastSync: 'Last sync 2m ago', status: 'green' },
])

const syncing = ref(null)

const statusDot = {
  green: '#22c55e',
  yellow: '#f59e0b',
  red: '#ef4444',
}

const handleSync = (id) => {
  syncing.value = id
  setTimeout(() => {
    sources.value = sources.value.map(s =>
      s.id === id ? { ...s, lastSync: 'Last sync just now', status: 'green' } : s
    )
    syncing.value = null
  }, 1200)
}
</script>

<style scoped>
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.sync-btn {
  height: 34px;
  padding: 0 14px;
  background: none;
  border-radius: 7px;
  border: 1px solid #e5e7eb;
  cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 600;
  font-size: 13px;
  color: #374151;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: all 0.2s;
}

.sync-btn:hover:not(.syncing) {
  border-color: #1222c7;
  color: #1222c7;
}

.sync-btn.syncing {
  color: #9ca3af;
  cursor: not-allowed;
}
</style>
<template>
  <div style="background: white; border-radius: 12px; border: 1px solid #f3f4f6; padding: 28px">
    <h2 style="font-weight: 600; font-size: 17px; color: #080c18; margin: 0 0 8px">
      Notification Configuration
    </h2>
    
    <div style="display: flex; flex-direction: column">
      <div
        v-for="(item, idx) in notificationItems"
        :key="item.id"
        :style="{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px 0',
          borderBottom: idx < notificationItems.length - 1 ? '1px solid #f3f4f6' : 'none',
        }"
      >
        <div>
          <p style="font-weight: 600; font-size: 15px; color: #080c18; margin: 0 0 4px">
            {{ item.label }}
          </p>
          <p style="font-weight: 400; font-size: 13px; color: #9ca3af; margin: 0">
            {{ item.description }}
          </p>
        </div>
        <Toggle
          :on="notificationStates[item.id]"
          @update:on="notificationStates[item.id] = $event"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import Toggle from '@/components/Toggle.vue'

const notificationItems = [
  {
    id: 'threshold',
    label: 'Threshold Alerts',
    description: 'When metrics cross defined thresholds',
    default: true,
  },
  {
    id: 'freshness',
    label: 'Data Freshness',
    description: 'When data sources fail to sync on time',
    default: true,
  },
  {
    id: 'permissions',
    label: 'Permission Changes',
    description: 'When your access level changes',
    default: false,
  },
  {
    id: 'reports',
    label: 'Reports Ready',
    description: 'When scheduled reports are generated',
    default: true,
  },
  {
    id: 'updates',
    label: 'System Updates',
    description: 'Platform maintenance and feature releases',
    default: false,
  },
]

const notificationStates = reactive(
  Object.fromEntries(notificationItems.map(i => [i.id, i.default]))
)
</script>
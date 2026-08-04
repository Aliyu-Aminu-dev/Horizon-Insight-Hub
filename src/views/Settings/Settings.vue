<template>
  <div style="padding: 32px 28px; font-family: 'Plus Jakarta Sans', sans-serif; min-height: 100%">
    <h1 style="font-weight: 700; font-size: 26px; color: #080c18; margin: 0 0 28px">Settings</h1>

    <div style="display: flex; gap: 24px; align-items: flex-start">
      <!-- Left Navigation -->
      <nav style="width: 180px; flex-shrink: 0; display: flex; flex-direction: column; gap: 4px">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="navigateTo(tab.id)"
          :class="['nav-btn', { active: isActive(tab.id) }]"
        >
          <component :is="tab.icon" :active="isActive(tab.id)" style="width: 16px; height: 16px" />
          {{ tab.label }}
        </button>
      </nav>

      <!-- Content Area - Router View -->
      <div style="flex: 1; min-width: 0">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import PreferencesIcon from '@/components/icons/PreferencesIcon.vue'
import NotificationsIcon from '@/components/icons/NotificationsIcon.vue'
import UsersIcon from '@/components/icons/UsersIcon.vue'
import DataSourcesIcon from '@/components/icons/DataSourcesIcon.vue'
import PermissionsIcon from '@/components/icons/PermissionsIcon.vue'

const router = useRouter()
const route = useRoute()

const tabs = [
  { id: 'preferences', label: 'Preferences', icon: PreferencesIcon },
  { id: 'notifications', label: 'Notifications', icon: NotificationsIcon },
  { id: 'users', label: 'User Management', icon: UsersIcon },
  { id: 'datasources', label: 'Data Sources', icon: DataSourcesIcon },
  { id: 'permissions', label: 'Permissions', icon: PermissionsIcon },
]

const currentTab = computed(() => {
  const path = route.path
  if (path.includes('preferences')) return 'preferences'
  if (path.includes('notifications')) return 'notifications'
  if (path.includes('users')) return 'users'
  if (path.includes('datasources')) return 'datasources'
  if (path.includes('permissions')) return 'permissions'
  return 'preferences'
})

const isActive = (tabId) => currentTab.value === tabId

const navigateTo = (tabId) => {
  router.push(`/settings/${tabId}`)
}
</script>

<style scoped>
.nav-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 9px;
  border: none;
  cursor: pointer;
  background: transparent;
  color: #707070;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 500;
  font-size: 14px;
  text-align: left;
  transition: all 0.15s;
  width: 100%;
}

.nav-btn:hover:not(.active) {
  background: #f3f4f6;
}

.nav-btn.active {
  background: #1222c7;
  color: white;
  font-weight: 600;
}
</style>
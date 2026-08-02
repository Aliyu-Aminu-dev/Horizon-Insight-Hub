<template>
  <div class="flex gap-8">
    <!-- Sidebar Menu -->
    <div class="w-64">
      <div class="space-y-2">
        <router-link
          v-for="item in settingsMenu"
          :key="item.path"
          :to="`/settings${item.path}`"
          :class="cn(
            'flex items-center gap-3 px-4 py-3 rounded-lg transition',
            isActive(item.path)
              ? 'bg-primary-600 text-white'
              : 'text-gray-400 hover:text-white hover:bg-dark-bg'
          )"
        >
          <component :is="item.icon" class="w-5 h-5" />
          <span>{{ item.label }}</span>
        </router-link>
      </div>
    </div>

    <!-- Main Content -->
    <div class="flex-1">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { cn } from '@/utils/cn'
import { User, Settings, Bell, Users, Database, Lock } from 'lucide-vue-next'

const route = useRoute()

const settingsMenu = [
  { label: 'Profile', path: '/profile', icon: User },
  { label: 'Preferences', path: '/preferences', icon: Settings },
  { label: 'Notifications', path: '/notifications', icon: Bell },
  { label: 'User Management', path: '/user-management', icon: Users },
  { label: 'Data Sources', path: '/data-sources', icon: Database },
  { label: 'Permissions', path: '/permissions', icon: Lock }
]

const isActive = (path) => {
  return route.path === `/settings${path}` || route.path.startsWith(`/settings${path}/`)
}
</script>
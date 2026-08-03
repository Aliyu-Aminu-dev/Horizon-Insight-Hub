<template>
  <aside
    :class="cn(
      'fixed left-0 top-0 h-screen bg-white border-r border-gray-200 transition-all duration-300 z-40 flex flex-col',
      collapsed ? 'w-20' : 'w-64'
    )"
  >
    <!-- Logo Section -->
    <div class="border-b border-gray-200 p-4 h-20 flex items-center justify-between">
      <router-link to="/" v-if="!collapsed" class="flex items-center gap-3 flex-1">
        <div class="w-10 h-10 bg-blue-600 rounded flex items-center justify-center flex-shrink-0">
          <span class="text-white font-bold text-lg">H</span>
        </div>
        <div class="min-w-0">
          <p class="font-bold text-gray-900 text-sm leading-none">HORIZON</p>
          <p class="text-xs text-gray-500 leading-none">InsightHub</p>
        </div>
      </router-link>
      <router-link to="/" v-else class="flex items-center justify-center w-full">
        <div class="w-10 h-10 bg-blue-600 rounded flex items-center justify-center">
          <span class="text-white font-bold text-lg">H</span>
        </div>
      </router-link>
      <button
        @click="$emit('toggle')"
        class="hover:bg-gray-100 p-2 rounded-lg transition ml-2 flex-shrink-0"
      >
        <Menu :size="20" class="text-gray-600" />
      </button>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto px-3 py-4 space-y-1">
      <!-- Dashboards Section Header -->
      <div
        v-if="!collapsed"
        class="px-3 py-2 text-xs font-bold text-blue-600 uppercase tracking-wider mb-3"
      >
        Dashboards
      </div>

      <!-- Dashboard Items -->
      <nav-item
        v-for="item in dashboardItems"
        :key="item.path"
        :item="item"
        :collapsed="collapsed"
      />

      <!-- System Section Header -->
      <div
        v-if="!collapsed"
        class="px-3 py-4 mt-6 text-xs font-bold text-blue-600 uppercase tracking-wider"
      >
        System
      </div>

      <!-- System Items -->
      <nav-item
        v-for="item in systemItems"
        :key="item.path"
        :item="item"
        :collapsed="collapsed"
      />
    </nav>

    <!-- User Profile Section -->
    <div class="border-t border-gray-200 p-4">
      <div
        v-if="!collapsed"
        class="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition"
      >
        <div
          class="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold flex-shrink-0 text-sm"
        >
          {{ userInitial }}
        </div>
        <div class="min-w-0 flex-1">
          <p class="font-semibold text-sm text-gray-900 truncate">
            {{ userName }}
          </p>
          <p class="text-xs text-gray-500 truncate">
            {{ userRole }} · InsightHub
          </p>
        </div>
      </div>
      <div v-else class="flex justify-center">
        <div
          class="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold text-sm"
        >
          {{ userInitial }}
        </div>
      </div>
    </div>
  </aside>

  <!-- Spacer for fixed sidebar -->
  <div :class="collapsed ? 'w-20' : 'w-64'" />
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useUserStore } from '@/stores/user'
import { cn } from '@/utils/cn'
import {
  Menu,
  Home,
  Lock,
  Users,
  TrendingUp,
  Zap,
  Settings,
  HelpCircle,
} from 'lucide-vue-next'
import NavItem from './NavItem.vue'

defineProps({
  collapsed: Boolean,
})

defineEmits(['toggle'])

const router = useRouter()
const authStore = useAuthStore()
const userStore = useUserStore()

// Dashboard items - All users see all dashboards
const dashboardItems = computed(() => [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Admin', path: '/admin', icon: Lock },
  { label: 'Manager', path: '/manager', icon: Users },
  { label: 'Analyst', path: '/analytics', icon: TrendingUp },
  { label: 'Builder', path: '/builder', icon: Zap },
])

// System items (Settings and Support)
const systemItems = computed(() => [
  { label: 'Settings', path: '/settings', icon: Settings },
  { label: 'Support', path: '/support', icon: HelpCircle },
])

// User info
const userName = computed(() => authStore.user?.name || 'User')

const userRole = computed(() => {
  const role = userStore.userRole
  return role.charAt(0).toUpperCase() + role.slice(1)
})

const userInitial = computed(() => {
  return authStore.user?.name?.charAt(0).toUpperCase() || 'U'
})
</script>

<style scoped>
/* Smooth transitions */
* {
  transition: width 0.3s ease;
}

/* Scrollbar styling */
nav::-webkit-scrollbar {
  width: 6px;
}

nav::-webkit-scrollbar-track {
  background: transparent;
}

nav::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 3px;
}

nav::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}
</style>
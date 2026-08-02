<template>
  <aside
    :class="cn(
      'fixed left-0 top-0 h-screen bg-dark-card border-r border-dark-border transition-all duration-300 z-40',
      collapsed ? 'w-20' : 'w-64'
    )"
  >
    <!-- Logo -->
    <div class="flex items-center justify-between p-4 border-b border-dark-border h-16">
      <router-link to="/" v-if="!collapsed" class="flex items-center gap-2">
        <div class="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
          <BarChart3 class="w-5 h-5 text-white" />
        </div>
        <span class="font-bold text-white">Horizon</span>
      </router-link>
      <button @click="$emit('toggle')" class="hover:bg-dark-bg p-2 rounded-lg transition">
        <Menu class="w-5 h-5 text-gray-400" />
      </button>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto p-4 space-y-2">
      <nav-item
        v-for="item in navItems"
        :key="item.path"
        :item="item"
        :collapsed="collapsed"
      />
    </nav>

    <!-- User section -->
    <div class="border-t border-dark-border p-4">
      <button
        @click="logout"
        :class="cn(
          'flex items-center gap-3 w-full p-3 rounded-lg hover:bg-dark-bg transition text-gray-400 hover:text-white',
          collapsed && 'justify-center'
        )"
      >
        <LogOut class="w-5 h-5" />
        <span v-if="!collapsed">Logout</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useUserStore } from '@/stores/user'
import { cn } from '@/utils/cn'
import { Menu, LogOut, BarChart3, Home, BarChart2, Settings, Zap, Users, Lock } from 'lucide-vue-next'
import NavItem from './NavItem.vue'

defineProps({
  collapsed: Boolean
})

defineEmits(['toggle'])

const router = useRouter()
const authStore = useAuthStore()
const userStore = useUserStore()

const navItems = computed(() => {
  const items = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Analytics', path: '/analytics', icon: BarChart2 },
    { label: 'Builder', path: '/builder', icon: Zap }
  ]

  // Add role-based items
  if (userStore.userRole === 'manager' || userStore.userRole === 'admin') {
    items.push({ label: 'Manager', path: '/manager', icon: Users })
  }

  if (userStore.userRole === 'admin') {
    items.push({ label: 'Admin', path: '/admin', icon: Lock })
  }

  items.push({ label: 'Settings', path: '/settings', icon: Settings })

  return items
})

const logout = () => {
  authStore.logout()
  router.push('/signin')
}
</script>
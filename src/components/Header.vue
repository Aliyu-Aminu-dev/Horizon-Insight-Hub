<template>
  <header class="bg-dark-card border-b border-dark-border h-16 flex items-center justify-between px-4 md:px-8">
    <!-- Left section -->
    <div class="flex items-center gap-4">
      <button @click="$emit('toggle-sidebar')" class="p-2 hover:bg-dark-bg rounded-lg transition md:hidden">
        <Menu class="w-5 h-5 text-gray-400" />
      </button>
      <h1 class="text-lg font-semibold text-white hidden md:block">
        {{ pageTitle }}
      </h1>
    </div>

    <!-- Right section -->
    <div class="flex items-center gap-4">
      <!-- Search -->
      <div class="hidden md:flex items-center gap-2 bg-dark-bg rounded-lg px-3 py-2">
        <Search class="w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          class="bg-transparent outline-none text-sm text-gray-300 placeholder-gray-500 w-40"
        />
      </div>

      <!-- Notifications -->
      <button class="p-2 hover:bg-dark-bg rounded-lg transition relative">
        <Bell class="w-5 h-5 text-gray-400 hover:text-white transition" />
        <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>

      <!-- User menu -->
      <div class="relative">
        <button
          @click="showUserMenu = !showUserMenu"
          class="flex items-center gap-2 p-2 hover:bg-dark-bg rounded-lg transition"
        >
          <div class="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {{ userInitial }}
          </div>
          <ChevronDown class="w-4 h-4 text-gray-400 hidden md:block" />
        </button>

        <!-- Dropdown menu -->
        <transition
          enter-active-class="transition ease-out duration-100"
          enter-from-class="transform opacity-0 scale-95"
          enter-to-class="transform opacity-100 scale-100"
          leave-active-class="transition ease-in duration-75"
          leave-from-class="transform opacity-100 scale-100"
          leave-to-class="transform opacity-0 scale-95"
        >
          <div
            v-if="showUserMenu"
            class="absolute right-0 mt-2 w-48 bg-dark-card border border-dark-border rounded-lg shadow-lg z-50"
          >
            <router-link
              to="/settings/profile"
              class="block px-4 py-2 text-sm text-gray-300 hover:bg-dark-bg hover:text-white"
              @click="showUserMenu = false"
            >
              Profile
            </router-link>
            <router-link
              to="/settings/preferences"
              class="block px-4 py-2 text-sm text-gray-300 hover:bg-dark-bg hover:text-white"
              @click="showUserMenu = false"
            >
              Preferences
            </router-link>
            <button
              @click="logout"
              class="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-dark-bg hover:text-white border-t border-dark-border"
            >
              Logout
            </button>
          </div>
        </transition>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { Menu, Bell, ChevronDown, Search } from 'lucide-vue-next'

defineEmits(['toggle-sidebar'])

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const showUserMenu = ref(false)

const pageTitle = computed(() => {
  const titles = {
    Home: 'Dashboard',
    Analytics: 'Analytics',
    Builder: 'Dashboard Builder',
    Manager: 'Manager Dashboard',
    Admin: 'Admin Panel',
    Settings: 'Settings'
  }
  return titles[route.name] || 'Dashboard'
})

const userInitial = computed(() => {
  return authStore.user?.name?.charAt(0).toUpperCase() || 'U'
})

const logout = () => {
  authStore.logout()
  router.push('/signin')
}
</script>
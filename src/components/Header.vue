<template>
  <header class="bg-white border-b border-gray-200 h-20 flex items-center justify-between px-8 sticky top-0 z-50 flex-shrink-0" style="position: sticky; top: 0">
    <!-- Left section -->
    <!-- Search -->
      <div class="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-2 flex-1 max-w-xs">
        <Search :size="18" class="text-gray-400" />
        <input
          type="text"
          placeholder="Search dashboards, metrics, reports…"
          class="bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400 w-full"
        />
      </div>

    <!-- Right section -->
    <div class="flex items-center gap-4">

      <!-- Notifications -->
      <div class="relative">
        <button
          class="p-2 hover:bg-gray-100 rounded-lg transition relative"
          @click="showNotifications = !showNotifications"
        >
          <Bell :size="20" class="text-gray-600 hover:text-gray-900 transition" />
          <!-- Badge with notification count -->
          <span 
            v-if="notifications.length > 0"
            class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold"
          >
            {{ notifications.length }}
          </span>
        </button>

        <!-- Notifications Dropdown -->
        <div
          v-if="showNotifications"
          class="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-xl z-50"
        >
          <div class="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 class="font-semibold text-gray-900">Notifications</h3>
            <span class="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-semibold">
              {{ notifications.length }}
            </span>
          </div>
          <div class="max-h-96 overflow-y-auto">
            <div
              v-for="notification in notifications"
              :key="notification.id"
              class="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition"
            >
              <p class="text-sm font-medium text-gray-900">{{ notification.title }}</p>
              <p class="text-xs text-gray-600 mt-1">{{ notification.message }}</p>
              <p class="text-xs text-gray-400 mt-2">{{ notification.time }}</p>
            </div>
          </div>
          <div v-if="notifications.length === 0" class="p-8 text-center">
            <p class="text-gray-500 text-sm">No notifications</p>
          </div>
        </div>
      </div>

      <!-- User Profile Menu - THIS IS THE MAIN FIX -->
      <div class="relative">
        <!-- Avatar Button -->
        <button
          type="button"
          class="flex items-center gap-2 p-1 hover:bg-gray-100 rounded-lg transition focus:outline-none"
          @click="toggleUserMenu"
        >
        <img
          src="@/assets/images/profile.png"
          alt="userName"
          class="w-10 h-10 rounded-full object-cover flex-shrink-0"
        />
          <ChevronDown :size="18" class="text-gray-600 hidden md:block" />
        </button>

        <!-- Dropdown Menu - Using v-if with proper z-index -->
        <div
          v-if="isUserMenuOpen"
          class="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-50 overflow-hidden"
        >
          <!-- User Info Section -->
          <div class="p-4 border-b border-gray-200 bg-gray-50">
            <p class="text-sm font-semibold text-gray-900">{{ userName }}</p>
            <p class="text-xs text-gray-600 mt-1">{{ userEmail }}</p>
          </div>

          <!-- Menu Items Section -->
          <div class="py-1">
            <!-- Profile Link -->
            <router-link
              to="/settings/profile"
              class="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition"
              @click="closeMenu"
            >
              <User :size="16" class="text-gray-500" />
              <span>Profile Settings</span>
            </router-link>

            <!-- Preferences Link -->
            <router-link
              to="/settings/preferences"
              class="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition border-b border-gray-100"
              @click="closeMenu"
            >
              <Settings :size="16" class="text-gray-500" />
              <span>Preferences</span>
            </router-link>

            <!-- Logout Button -->
            <button
              type="button"
              class="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition font-medium"
              @click="handleLogout"
            >
              <LogOut :size="16" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        <!-- Close menu when clicking outside -->
        <div
          v-if="isUserMenuOpen"
          class="fixed inset-0 z-40"
          @click="closeMenu"
        ></div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import {
  Menu,
  Bell,
  ChevronDown,
  Search,
  User,
  Settings,
  LogOut,
} from 'lucide-vue-next'

defineEmits(['toggle-sidebar'])

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

// State
const isUserMenuOpen = ref(false)
const showNotifications = ref(false)

// Mock notifications
const notifications = ref([
  {
    id: 1,
    title: 'New Report Available',
    message: 'Your Q2 sales report is ready',
    time: '5 minutes ago',
  },
  {
    id: 2,
    title: 'Team Update',
    message: 'Sarah shared a new dashboard',
    time: '2 hours ago',
  },
  {
    id: 3,
    title: 'Alert Triggered',
    message: 'Revenue threshold exceeded',
    time: '4 hours ago',
  },
])

// Page title based on route
const pageTitle = computed(() => {
  const titles = {
    Home: 'Dashboard',
    Analytics: 'Analytics',
    Builder: 'Dashboard Builder',
    Manager: 'Manager Dashboard',
    Admin: 'Admin Panel',
    Settings: 'Settings',
    Profile: 'Profile Settings',
    Preferences: 'Preferences',
    Support: 'Support',
  }
  return titles[route.name] || 'Dashboard'
})

// User info
const userName = computed(() => authStore.user?.name || 'User')
const userEmail = computed(() => authStore.user?.email || 'user@example.com')
const userInitial = computed(() => {
  return authStore.user?.name?.charAt(0).toUpperCase() || 'U'
})

// Methods
const toggleUserMenu = () => {
  isUserMenuOpen.value = !isUserMenuOpen.value
  showNotifications.value = false
}

const closeMenu = () => {
  isUserMenuOpen.value = false
}

const handleLogout = async () => {
  closeMenu()
  await new Promise(resolve => setTimeout(resolve, 100))
  authStore.logout()
  await router.push('/signin')
}
</script>

<style scoped>
input::placeholder {
  color: #9ca3af;
}

/* Ensure smooth transitions */
button {
  transition: all 0.2s ease;
}
</style>
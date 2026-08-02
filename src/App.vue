<template>
  <div class="min-h-screen bg-dark-bg">
    <!-- Check if on auth page -->
    <template v-if="isAuthPage">
      <router-view />
    </template>

    <!-- Main app layout -->
    <template v-else>
      <div class="flex h-screen overflow-hidden">
        <!-- Sidebar -->
        <Sidebar :collapsed="sidebarCollapsed" @toggle="sidebarCollapsed = !sidebarCollapsed" />

        <!-- Main content -->
        <div class="flex-1 overflow-auto">
          <!-- Header -->
          <Header @toggle-sidebar="sidebarCollapsed = !sidebarCollapsed" />

          <!-- Page content -->
          <main class="p-4 md:p-8 bg-dark-bg min-h-screen">
            <router-view />
          </main>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import Sidebar from '@/components/Sidebar.vue'
import Header from '@/components/Header.vue'

const route = useRoute()
const authStore = useAuthStore()
const sidebarCollapsed = ref(false)

const isAuthPage = computed(() => {
  return ['SignUp', 'SignIn', 'ForgotPassword', 'SSO'].includes(route.name)
})
</script>
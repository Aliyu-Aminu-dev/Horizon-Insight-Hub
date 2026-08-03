<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Check if on auth page -->
    <template v-if="isAuthPage">
      <router-view />
    </template>

    <!-- Main app layout -->
    <template v-else>
      <div class="flex h-screen bg-gray-50" style="overflow: clip">
        <!-- Sidebar -->
        <Sidebar :collapsed="sidebarCollapsed" @toggle="toggleSidebar" />

        <!-- Main content wrapper -->
        <div class="flex-1 flex flex-col" style="min-width: 0; position: relative; z-index: 0">
          <!-- Header with higher z-index -->
          <Header @toggle-sidebar="toggleSidebar" style="position: relative; z-index: 40" />

          <!-- Page content - KEY FIX: Remove overflow-hidden, use overflow-y-auto -->
          <main class="flex-1 overflow-y-auto overflow-x-hidden bg-gray-50" style="position: relative; z-index: 1">
            <router-view :key="route.fullPath" />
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

const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  height: 100%;
}

#app {
  height: 100vh;
  width: 100vw;
}
</style>
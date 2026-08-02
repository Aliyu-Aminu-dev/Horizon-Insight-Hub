<template>
  <div class="min-h-screen bg-gradient-to-br from-dark-bg to-dark-card flex items-center justify-center p-4">
    <div class="text-center max-w-md">
      <!-- 403 Icon -->
      <div class="mb-8">
        <div class="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock class="w-12 h-12 text-red-400" />
        </div>
        <h1 class="text-4xl font-bold text-white mb-2">Access Denied</h1>
        <p class="text-gray-400 text-lg">You don't have permission to access this page.</p>
      </div>

      <!-- Buttons -->
      <div class="flex gap-4 justify-center">
        <router-link
          to="/"
          class="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition font-medium"
        >
          Go to Home
        </router-link>
        <button
          @click="$router.back()"
          class="px-6 py-3 border border-dark-border text-gray-300 hover:text-white rounded-lg transition font-medium"
        >
          Go Back
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Lock } from 'lucide-vue-next'
</script>
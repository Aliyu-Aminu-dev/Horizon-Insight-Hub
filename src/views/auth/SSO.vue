<template>
  <div class="min-h-screen bg-gradient-to-br from-dark-bg to-dark-card flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Card -->
      <div class="bg-dark-card border border-dark-border rounded-2xl p-8 shadow-2xl">
        <!-- Header -->
        <div class="text-center mb-8">
          <Loader class="w-12 h-12 text-primary-500 animate-spin mx-auto mb-4" />
          <h1 class="text-2xl font-bold text-white">Authenticating</h1>
          <p class="text-gray-400 mt-2">Please wait while we sign you in...</p>
        </div>

        <!-- Status -->
        <div v-if="error" class="p-4 bg-red-500/10 border border-red-500 rounded-lg">
          <p class="text-red-400 font-medium">Authentication Failed</p>
          <p class="text-red-300 text-sm mt-2">{{ error }}</p>
          <router-link to="/signin" class="inline-block mt-4 text-primary-400 hover:text-primary-300 text-sm">
            Back to sign in
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { Loader } from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const error = ref('')

onMounted(async () => {
  try {
    const provider = route.query.provider
    const code = route.query.code

    if (!provider || !code) {
      error.value = 'Invalid authentication request'
      return
    }

    // Call SSO endpoint
    // const response = await api.post('/auth/sso', { provider, code })
    // Handle response and redirect

    // Mock successful SSO
    setTimeout(() => {
      router.push('/')
    }, 2000)
  } catch (err) {
    error.value = err.message || 'Authentication failed'
  }
})
</script>
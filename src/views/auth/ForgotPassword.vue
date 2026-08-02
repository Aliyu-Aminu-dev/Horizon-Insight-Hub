<template>
  <div class="min-h-screen bg-gradient-to-br from-dark-bg to-dark-card flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Card -->
      <div class="bg-dark-card border border-dark-border rounded-2xl p-8 shadow-2xl">
        <!-- Header -->
        <div class="text-center mb-8">
          <button
            @click="$router.back()"
            class="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 mb-4 text-sm font-medium"
          >
            <ArrowLeft class="w-4 h-4" />
            Back
          </button>
          <h1 class="text-2xl font-bold text-white">Reset Password</h1>
          <p class="text-gray-400 mt-2">Enter your email to receive reset instructions</p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleForgotPassword" class="space-y-6">
          <!-- Email Input -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
            <input
              v-model="email"
              type="email"
              placeholder="you@example.com"
              class="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition"
              required
            />
          </div>

          <!-- Success Message -->
          <div v-if="success" class="p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-400 text-sm">
            <p class="font-medium">Check your email!</p>
            <p class="mt-1">We've sent password reset instructions to {{ email }}</p>
          </div>

          <!-- Error Message -->
          <div v-if="error" class="p-3 bg-red-500/10 border border-red-500 rounded-lg text-red-400 text-sm">
            {{ error }}
          </div>

          <!-- Submit Button -->
          <button
            v-if="!success"
            type="submit"
            :disabled="loading"
            class="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <span v-if="loading" class="animate-spin">
              <Loader class="w-4 h-4" />
            </span>
            {{ loading ? 'Sending...' : 'Send Reset Link' }}
          </button>

          <router-link
            v-else
            to="/signin"
            class="block text-center w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Back to Sign In
          </router-link>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ArrowLeft, Loader } from 'lucide-vue-next'

const email = ref('')
const loading = ref(false)
const error = ref('')
const success = ref(false)

const handleForgotPassword = async () => {
  loading.value = true
  error.value = ''

  try {
    // API call would go here
    // await api.post('/auth/forgot-password', { email: email.value })
    success.value = true
  } catch (err) {
    error.value = 'Failed to send reset link. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>
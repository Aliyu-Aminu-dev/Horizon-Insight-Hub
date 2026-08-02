<template>
  <div class="min-h-screen bg-gradient-to-br from-dark-bg to-dark-card flex items-center justify-center p-4">
    <div class="text-center max-w-md">
      <!-- 404 Icon -->
      <div class="mb-8">
        <div class="text-9xl font-bold text-primary-600 mb-4">404</div>
        <h1 class="text-4xl font-bold text-white mb-2">Page Not Found</h1>
        <p class="text-gray-400 text-lg">The page you're looking for doesn't exist or has been moved.</p>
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

      <!-- Illustration -->
      <div class="mt-12">
        <svg class="w-64 h-64 mx-auto text-primary-600/20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor"/>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup>
// No script needed
</script>
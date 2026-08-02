<template>
  <div class="space-y-8">
    <div>
      <h2 class="text-2xl font-bold text-white">Preferences</h2>
      <p class="text-gray-400">Customize your experience</p>
    </div>

    <!-- Theme Section -->
    <card title="Theme">
      <div class="space-y-4">
        <div class="flex items-center gap-4">
          <input type="radio" id="light" name="theme" value="light" class="w-4 h-4" />
          <label for="light" class="text-white cursor-pointer">Light Mode</label>
        </div>
        <div class="flex items-center gap-4">
          <input type="radio" id="dark" name="theme" value="dark" class="w-4 h-4" checked />
          <label for="dark" class="text-white cursor-pointer">Dark Mode</label>
        </div>
      </div>
    </card>

    <!-- Language Section -->
    <card title="Language">
      <select class="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary-500">
        <option>English</option>
        <option>Spanish</option>
        <option>French</option>
        <option>German</option>
      </select>
    </card>

    <!-- Date & Time -->
    <card title="Date & Time">
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2">Timezone</label>
          <select class="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary-500">
            <option>UTC</option>
            <option>GMT+1</option>
            <option>EST</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2">Date Format</label>
          <select class="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary-500">
            <option>MM/DD/YYYY</option>
            <option>DD/MM/YYYY</option>
            <option>YYYY-MM-DD</option>
          </select>
        </div>
      </div>
    </card>

    <!-- Save Button -->
    <div class="flex gap-3">
      <button class="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition">
        Save Preferences
      </button>
    </div>
  </div>
</template>

<script setup>
import Card from '@/components/Card.vue'
</script>
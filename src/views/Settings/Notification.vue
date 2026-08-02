<template>
  <div class="space-y-8">
    <div>
      <h2 class="text-2xl font-bold text-white">Notifications</h2>
      <p class="text-gray-400">Manage how you receive notifications</p>
    </div>

    <!-- Email Notifications -->
    <card title="Email Notifications">
      <div class="space-y-4">
        <notification-toggle label="Weekly Summary" :enabled="true" />
        <notification-toggle label="Dashboard Updates" :enabled="true" />
        <notification-toggle label="Data Alerts" :enabled="true" />
        <notification-toggle label="System Notifications" :enabled="false" />
      </div>
    </card>

    <!-- Push Notifications -->
    <card title="Push Notifications">
      <div class="space-y-4">
        <notification-toggle label="Browser Notifications" :enabled="false" />
        <notification-toggle label="Desktop Notifications" :enabled="false" />
      </div>
    </card>

    <!-- Save Button -->
    <div class="flex gap-3">
      <button class="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition">
        Save Settings
      </button>
    </div>
  </div>
</template>

<script setup>
import Card from '@/components/Card.vue'
import NotificationToggle from '@/components/NotificationToggle.vue'
</script>
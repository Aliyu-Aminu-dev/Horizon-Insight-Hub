<template>
  <div class="space-y-8">
    <div>
      <h2 class="text-2xl font-bold text-white">Profile Settings</h2>
      <p class="text-gray-400">Manage your account information</p>
    </div>

    <!-- Avatar Section -->
    <card>
      <div class="flex items-center gap-6">
        <div class="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
          {{ userInitial }}
        </div>
        <div class="space-y-3">
          <div>
            <h3 class="text-white font-semibold">Profile Picture</h3>
            <p class="text-gray-400 text-sm">JPG, PNG or GIF. Max size 5MB</p>
          </div>
          <div class="flex gap-2">
            <button class="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition text-sm">
              Upload
            </button>
            <button class="px-4 py-2 border border-dark-border text-gray-300 hover:text-white rounded-lg transition text-sm">
              Remove
            </button>
          </div>
        </div>
      </div>
    </card>

    <!-- Profile Form -->
    <card>
      <form @submit.prevent="saveProfile" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">First Name</label>
            <input
              v-model="profileForm.firstName"
              type="text"
              class="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
            <input
              v-model="profileForm.lastName"
              type="text"
              class="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary-500"
            />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
          <input
            v-model="profileForm.email"
            type="email"
            class="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary-500"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2">Bio</label>
          <textarea
            v-model="profileForm.bio"
            rows="4"
            class="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary-500"
          ></textarea>
        </div>

        <div class="flex gap-3">
          <button type="submit" class="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition">
            Save Changes
          </button>
          <button type="button" class="px-6 py-2 border border-dark-border text-gray-300 rounded-lg hover:bg-dark-bg transition">
            Cancel
          </button>
        </div>
      </form>
    </card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import Card from '@/components/Card.vue'

const authStore = useAuthStore()

const profileForm = ref({
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  bio: ''
})

const userInitial = computed(() => {
  return (profileForm.value.firstName.charAt(0) + profileForm.value.lastName.charAt(0)).toUpperCase()
})

const saveProfile = async () => {
  // Save profile logic
  console.log('Profile saved')
}
</script>
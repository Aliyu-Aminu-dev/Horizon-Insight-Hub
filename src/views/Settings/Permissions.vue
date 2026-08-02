<template>
  <div class="space-y-8">
    <div>
      <h2 class="text-2xl font-bold text-white">Permissions</h2>
      <p class="text-gray-400">Manage role-based access control</p>
    </div>

    <!-- Roles & Permissions -->
    <div class="space-y-6">
      <permission-role
        v-for="role in roles"
        :key="role.id"
        :role="role"
      />
    </div>

    <!-- Save Button -->
    <div class="flex gap-3">
      <button class="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition">
        Save Permissions
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import PermissionRole from '@/components/PermissionRole.vue'

const roles = ref([
  {
    id: 1,
    name: 'Admin',
    description: 'Full system access',
    permissions: ['read', 'write', 'delete', 'admin']
  },
  {
    id: 2,
    name: 'Manager',
    description: 'Team management access',
    permissions: ['read', 'write']
  },
  {
    id: 3,
    name: 'User',
    description: 'Basic user access',
    permissions: ['read']
  }
])
</script>
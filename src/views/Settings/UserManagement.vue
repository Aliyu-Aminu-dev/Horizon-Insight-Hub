<template>
  <div class="space-y-8">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-bold text-white">User Management</h2>
        <p class="text-gray-400">Manage team members and their roles</p>
      </div>
      <button class="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition flex items-center gap-2">
        <Plus class="w-4 h-4" />
        Add User
      </button>
    </div>

    <!-- Users Table -->
    <card>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-dark-border">
              <th class="text-left py-3 px-4 text-gray-300 font-semibold">Name</th>
              <th class="text-left py-3 px-4 text-gray-300 font-semibold">Email</th>
              <th class="text-left py-3 px-4 text-gray-300 font-semibold">Role</th>
              <th class="text-left py-3 px-4 text-gray-300 font-semibold">Status</th>
              <th class="text-left py-3 px-4 text-gray-300 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id" class="border-b border-dark-border hover:bg-dark-bg transition">
              <td class="py-3 px-4 text-white">{{ user.name }}</td>
              <td class="py-3 px-4 text-gray-400">{{ user.email }}</td>
              <td class="py-3 px-4">
                <select class="bg-dark-bg border border-dark-border text-white rounded px-2 py-1 text-sm">
                  <option>Admin</option>
                  <option selected>Manager</option>
                  <option>User</option>
                </select>
              </td>
              <td class="py-3 px-4">
                <span class="px-3 py-1 rounded-full text-sm bg-green-500/20 text-green-400">Active</span>
              </td>
              <td class="py-3 px-4">
                <button class="text-red-400 hover:text-red-300 transition text-sm">Remove</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import Card from '@/components/Card.vue'

const users = ref([
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Manager' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'User' }
])
</script>
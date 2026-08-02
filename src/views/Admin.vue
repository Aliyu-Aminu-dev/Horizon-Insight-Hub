<template>
  <div class="space-y-8">
    <div>
      <h1 class="text-3xl font-bold text-white">Admin Panel</h1>
      <p class="text-gray-400">Manage users, permissions, and system settings</p>
    </div>

    <!-- Admin Tabs -->
    <div class="flex gap-4 border-b border-dark-border">
      <button
        v-for="tab in tabs"
        :key="tab"
        @click="activeTab = tab"
        :class="cn(
          'px-4 py-3 font-medium transition border-b-2',
          activeTab === tab
            ? 'text-primary-400 border-primary-400'
            : 'text-gray-400 hover:text-gray-300 border-transparent'
        )"
      >
        {{ tab }}
      </button>
    </div>

    <!-- Tab Content -->
    <div class="space-y-6">
      <!-- Users Tab -->
      <div v-if="activeTab === 'Users'" class="space-y-4">
        <button class="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition">
          Add User
        </button>
        <admin-users-table />
      </div>

      <!-- System Settings Tab -->
      <div v-if="activeTab === 'System Settings'" class="space-y-4">
        <admin-settings-form />
      </div>

      <!-- Audit Log Tab -->
      <div v-if="activeTab === 'Audit Log'" class="space-y-4">
        <admin-audit-log />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { cn } from '@/utils/cn'
import AdminUsersTable from '@/components/AdminUsersTable.vue'
import AdminSettingsForm from '@/components/AdminSettingsForm.vue'
import AdminAuditLog from '@/components/AdminAuditLog.vue'

const activeTab = ref('Users')
const tabs = ref(['Users', 'System Settings', 'Audit Log'])
</script>
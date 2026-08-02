<template>
  <div class="space-y-8">
    <div>
      <h1 class="text-3xl font-bold text-white">Manager Dashboard</h1>
      <p class="text-gray-400">Monitor team performance and analytics</p>
    </div>

    <!-- Team Stats -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <stat-card v-for="stat in teamStats" :key="stat.label" :stat="stat" />
    </div>

    <!-- Team Members -->
    <card title="Team Members">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-dark-border">
              <th class="text-left py-3 px-4 text-gray-300 font-semibold">Name</th>
              <th class="text-left py-3 px-4 text-gray-300 font-semibold">Role</th>
              <th class="text-left py-3 px-4 text-gray-300 font-semibold">Status</th>
              <th class="text-left py-3 px-4 text-gray-300 font-semibold">Performance</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="member in teamMembers" :key="member.id" class="border-b border-dark-border hover:bg-dark-bg transition">
              <td class="py-3 px-4 text-white">{{ member.name }}</td>
              <td class="py-3 px-4 text-gray-400">{{ member.role }}</td>
              <td class="py-3 px-4">
                <span :class="cn('px-3 py-1 rounded-full text-sm', member.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400')">
                  {{ member.status }}
                </span>
              </td>
              <td class="py-3 px-4 text-gray-400">{{ member.performance }}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { cn } from '@/utils/cn'
import StatCard from '@/components/StatCard.vue'
import Card from '@/components/Card.vue'

const teamStats = ref([
  { label: 'Total Team Members', value: '24', change: '+2', icon: 'Users' },
  { label: 'Avg Performance', value: '87%', change: '+5%', icon: 'TrendingUp' },
  { label: 'Completed Tasks', value: '156', change: '+12', icon: 'CheckCircle' },
  { label: 'Active Projects', value: '8', change: '+1', icon: 'Folder' }
])

const teamMembers = ref([
  { id: 1, name: 'Alice Johnson', role: 'Analytics Lead', status: 'active', performance: 95 },
  { id: 2, name: 'Bob Smith', role: 'Data Analyst', status: 'active', performance: 87 },
  { id: 3, name: 'Carol White', role: 'Dashboard Designer', status: 'active', performance: 92 }
])
</script>
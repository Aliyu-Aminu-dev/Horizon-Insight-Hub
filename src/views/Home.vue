<template>
  <div class="space-y-8">
    <!-- Welcome Banner -->
    <div class="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
      <h1 class="text-4xl font-bold mb-2">Welcome back, {{ userStore.userRole }}!</h1>
      <p class="text-primary-100">Here's what's happening with your analytics today.</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <stat-card
        v-for="stat in stats"
        :key="stat.label"
        :stat="stat"
      />
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <card title="Revenue Trend">
        <div class="h-64 bg-dark-bg rounded-lg flex items-center justify-center text-gray-500">
          Chart placeholder
        </div>
      </card>
      <card title="Traffic Sources">
        <div class="h-64 bg-dark-bg rounded-lg flex items-center justify-center text-gray-500">
          Chart placeholder
        </div>
      </card>
    </div>

    <!-- Recent Activity -->
    <card title="Recent Activity">
      <div class="space-y-4">
        <activity-item
          v-for="activity in activities"
          :key="activity.id"
          :activity="activity"
        />
      </div>
    </card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useUserStore } from '@/stores/user'
import StatCard from '@/components/StatCard.vue'
import Card from '@/components/Card.vue'
import ActivityItem from '@/components/ActivityItem.vue'

const authStore = useAuthStore()
const userStore = useUserStore()

const stats = ref([
  { label: 'Total Revenue', value: '$45,231.89', change: '+20.1%', icon: 'TrendingUp' },
  { label: 'Active Users', value: '8,234', change: '+15.3%', icon: 'Users' },
  { label: 'Conversion Rate', value: '3.24%', change: '+2.1%', icon: 'Target' },
  { label: 'Total Views', value: '120,325', change: '+8.7%', icon: 'Eye' }
])

const activities = ref([
  { id: 1, title: 'New dashboard created', time: '2 hours ago', icon: 'Plus' },
  { id: 2, title: 'Data source connected', time: '4 hours ago', icon: 'Database' },
  { id: 3, title: 'Report shared', time: '1 day ago', icon: 'Share2' }
])
</script>
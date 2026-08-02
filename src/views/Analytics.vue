<template>
  <div class="space-y-8">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-white">Analytics</h1>
        <p class="text-gray-400">Track your business metrics and performance</p>
      </div>
      <button class="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition flex items-center gap-2">
        <Plus class="w-4 h-4" />
        New Dashboard
      </button>
    </div>

    <!-- Filters -->
    <div class="flex gap-4">
      <select class="px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-white focus:outline-none focus:border-primary-500">
        <option>Last 7 days</option>
        <option>Last 30 days</option>
        <option>Last 90 days</option>
        <option>Custom range</option>
      </select>
      <input
        type="text"
        placeholder="Search dashboards..."
        class="flex-1 px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500"
      />
    </div>

    <!-- Dashboard Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <dashboard-preview-card
        v-for="dashboard in dashboards"
        :key="dashboard.id"
        :dashboard="dashboard"
      />
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex items-center justify-center py-12">
      <Loader class="w-8 h-8 animate-spin text-primary-500" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAnalyticsStore } from '@/stores/analytics'
import { Plus, Loader } from 'lucide-vue-next'
import DashboardPreviewCard from '@/components/DashboardPreviewCard.vue'

const analyticsStore = useAnalyticsStore()

const dashboards = ref([])
const loading = ref(true)

onMounted(async () => {
  await analyticsStore.fetchDashboards()
  dashboards.value = analyticsStore.dashboards
  loading.value = false
})
</script>
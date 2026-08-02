<template>
  <div class="space-y-8">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-bold text-white">Data Sources</h2>
        <p class="text-gray-400">Manage your connected data sources</p>
      </div>
      <button class="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition flex items-center gap-2">
        <Plus class="w-4 h-4" />
        Connect Source
      </button>
    </div>

    <!-- Data Sources Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <data-source-card
        v-for="source in dataSources"
        :key="source.id"
        :source="source"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import DataSourceCard from '@/components/DataSourceCard.vue'

const dataSources = ref([
  { id: 1, name: 'Google Analytics', status: 'connected', icon: 'BarChart3', color: 'bg-orange-500' },
  { id: 2, name: 'Salesforce', status: 'connected', icon: 'Database', color: 'bg-blue-500' },
  { id: 3, name: 'Stripe', status: 'disconnected', icon: 'CreditCard', color: 'bg-purple-500' }
])
</script>
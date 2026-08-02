<template>
  <div class="space-y-8">
    <!-- Welcome Banner -->
    <div class="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white shadow-lg">
      <h1 class="text-4xl font-bold mb-2">Welcome back, {{ userName }}!</h1>
      <p class="text-blue-100">Here's what's happening with your analytics today.</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
      >
        <div class="flex items-center justify-between mb-4">
          <p class="text-gray-600 text-sm font-medium">{{ stat.label }}</p>
          <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <component :is="stat.icon" class="w-5 h-5 text-blue-600" />
          </div>
        </div>
        <p class="text-3xl font-bold text-gray-900">{{ stat.value }}</p>
        <p class="text-sm text-green-600 mt-2">{{ stat.change }}</p>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Revenue Trend Chart -->
      <div class="bg-white rounded-lg p-6 shadow-md">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
        <LineChart :chartData="revenueChartData" :options="chartOptions" />
      </div>

      <!-- Traffic Sources Chart -->
      <div class="bg-white rounded-lg p-6 shadow-md">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Traffic Sources</h3>
        <PieChart :chartData="trafficChartData" :options="chartOptions" />
      </div>
    </div>

    <!-- Recent Activity -->
    <div class="bg-white rounded-lg p-6 shadow-md">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
      <div class="space-y-4">
        <div
          v-for="activity in activities"
          :key="activity.id"
          class="flex items-start gap-4 pb-4 border-b last:border-b-0"
        >
          <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <component :is="activity.icon" class="w-5 h-5 text-blue-600" />
          </div>
          <div class="flex-1">
            <p class="text-gray-900 font-medium">{{ activity.title }}</p>
            <p class="text-gray-500 text-sm">{{ activity.time }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { LineChart, PieChart } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'
import {
  TrendingUp,
  Users,
  Target,
  Eye,
  Plus,
  Database,
  Share2,
} from 'lucide-vue-next'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

const authStore = useAuthStore()

const userName = computed(() => authStore.user?.name || 'User')

// Stats Data
const stats = ref([
  {
    label: 'Total Revenue',
    value: '$45,231.89',
    change: '+20.1% from last month',
    icon: TrendingUp,
  },
  {
    label: 'Active Users',
    value: '8,234',
    change: '+15.3% from last month',
    icon: Users,
  },
  {
    label: 'Conversion Rate',
    value: '3.24%',
    change: '+2.1% from last month',
    icon: Target,
  },
  {
    label: 'Total Views',
    value: '120,325',
    change: '+8.7% from last month',
    icon: Eye,
  },
])

// Revenue Chart Data
const revenueChartData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      label: 'Revenue',
      borderColor: '#2563eb',
      backgroundColor: 'rgba(37, 99, 235, 0.1)',
      data: [12000, 19000, 15000, 25000, 22000, 30000],
      fill: true,
      tension: 0.4,
      borderWidth: 2,
      pointRadius: 5,
      pointBackgroundColor: '#2563eb',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
    },
  ],
})

// Traffic Chart Data
const trafficChartData = ref({
  labels: ['Direct', 'Organic', 'Social', 'Referral', 'Paid'],
  datasets: [
    {
      label: 'Traffic',
      data: [30, 25, 20, 15, 10],
      backgroundColor: [
        '#2563eb',
        '#7c3aed',
        '#db2777',
        '#f59e0b',
        '#06b6d4',
      ],
      borderColor: '#fff',
      borderWidth: 2,
    },
  ],
})

// Chart Options
const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: true,
      position: 'bottom',
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      padding: 12,
      titleFont: { size: 14 },
      bodyFont: { size: 12 },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: 'rgba(0, 0, 0, 0.05)',
      },
    },
    x: {
      grid: {
        display: false,
      },
    },
  },
})

// Recent Activities
const activities = ref([
  {
    id: 1,
    title: 'New dashboard created',
    time: '2 hours ago',
    icon: Plus,
  },
  {
    id: 2,
    title: 'Data source connected',
    time: '4 hours ago',
    icon: Database,
  },
  {
    id: 3,
    title: 'Report shared with team',
    time: '1 day ago',
    icon: Share2,
  },
])
</script>

<style scoped>
/* Optional: Add custom styles if needed */
</style>
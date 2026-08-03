<template>
  <div style="padding: 24px 28px; font-family: 'Plus Jakarta Sans', sans-serif">
    <!-- Header Row -->
    <div
      style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 24px"
    >
      <div>
        <h1 style="font-weight: 700; font-size: 24px; color: #080c18; margin: 0">
          Welcome back, {{ userName }}!
        </h1>
        <p style="font-weight: 400; font-size: 13px; color: #707070; margin: 4px 0 0">
          Last login: Today at 9:14 AM
          <span style="color: #1222c7; font-weight: 600; cursor: pointer">
            • Admin
          </span>
        </p>
      </div>
      <button
        @click="openNewDashboard"
        style="display: flex; align-items: center; gap: 6px; background: #1222c7; border: none; border-radius: 8px; padding: 10px 18px; color: white; font-weight: 600; font-size: 13px; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif"
      >
        <span style="font-size: 16px">+</span> New Dashboard
      </button>
    </div>

   <!-- Stats Cards Grid -->
    <div
      style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px"
    >
      <div
        v-for="stat in stats"
        :key="stat.label"
        style="background: white; border-radius: 12px; padding: 18px; border: 1px solid #DFE3E6"
      >
        <div
          style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px"
        >
          <div
          >
            <img 
              :src="stat.image" 
              :alt="stat.label"
              style="width: 30px; height: 30px; object-fit: contain"
            />
          </div>
          <span
            :style="getStatBadgeStyle(stat.badgeUp)"
          >
            {{ stat.badgeUp ? '↗' : '↘' }} {{ stat.badge }}
          </span>
        </div>
        <div style="font-weight: 700; font-size: 26px; color: #080c18; line-height: 1; margin-bottom: 4px">
          {{ stat.value }}
        </div>
        <div style="font-weight: 400; font-size: 13px; color: #707070">
          {{ stat.label }}
        </div>
      </div>
    </div>

    <!-- Chart + Team Activity Grid -->
    <div
      style="display: grid; grid-template-columns: 1fr 360px; gap: 16px; margin-bottom: 24px"
    >
      <!-- Revenue Chart -->
      <div
        style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #DFE3E6"
      >
        <div
          style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px"
        >
          <div>
            <div style="font-weight: 700; font-size: 15px; color: #080c18">
              Revenue Overview
            </div>
            <div style="font-weight: 400; font-size: 12px; color: #707070">
              Jan – Dec 2024
            </div>
          </div>
          <button
            style="display: flex; align-items: center; gap: 4px; border: 1px solid #e5e7eb; border-radius: 6px; padding: 4px 10px; background: white; font-size: 13px; color: #080c18; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif"
          >
            December
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="#707070"
                stroke-width="1.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>

        <!-- Chart Container with defined height -->
        <div style="position: relative; width: 100%; height: 300px">
          <canvas ref="revenueChartRef" style="display: block"></canvas>
        </div>
      </div>

     <!-- Team Activity -->
      <div
        style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #DFE3E6"
      >
        <div
          style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px"
        >
          <div style="font-weight: 700; font-size: 15px; color: #080c18">
            Team Activity
          </div>
          <span
            style="font-size: 13px; color: #1222c7; font-weight: 600; cursor: pointer"
          >
            View all
          </span>
        </div>

        <div style="display: flex; flex-direction: column; gap: 14px">
          <div v-for="(activity, idx) in teamActivity" :key="idx" style="display: flex; align-items: flex-start; gap: 10px">
            <!-- Avatar Image -->
            <img 
              :src="activity.avatar" 
              :alt="activity.user"
              style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover; flex-shrink: 0; margin-top: 2px"
            />
            <!-- Activity Text -->
            <div style="flex: 1">
              <p style="margin: 0; font-size: 12px; color: #080c18; line-height: 1.4">
                <span style="color: #1222c7; font-weight: 600; cursor: pointer">
                  {{ activity.user }}
                </span>
                {{ activity.action }}
                <span style="color: #1222c7; font-weight: 600; cursor: pointer">
                  {{ activity.item }}
                </span>
              </p>
              <p style="margin: 2px 0 0; font-size: 11px; color: #ababab">
                {{ activity.time }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pinned Dashboards & Top Performers Table -->
    <div style="background: white; border-radius: 12px; border: 1px solid #DFE3E6; overflow: hidden">
      <!-- Header -->
      <div
        style="padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f3f4f6"
      >
        <div style="font-weight: 700; font-size: 14px; color: #080c18">
          Pinned Dashboards
        </div>
        <span
          style="font-size: 13px; color: #1222c7; font-weight: 600; cursor: pointer"
        >
          Browse all ›
        </span>
      </div>

      <!-- Top Performers Header -->
      <div
        style="padding: 16px 20px 12px; display: flex; justify-content: space-between; align-items: center"
      >
        <div style="font-weight: 700; font-size: 16px; color: #080c18">
          Top Performers
        </div>
        <div style="display: flex; gap: 4px">
          <button
            v-for="timeRange in timeRanges"
            :key="timeRange"
            @click="activeRange = timeRange"
            :class="['time-range-btn', { active: activeRange === timeRange }]"
          >
            {{ timeRange }}
          </button>
          <button
            style="background: none; border: none; cursor: pointer; color: #707070; padding: 4px 6px"
          >
            ⋮
          </button>
        </div>
      </div>

      <!-- Table -->
      <table style="width: 100%; border-collapse: collapse">
        <tbody>
          <tr v-for="(performer, idx) in performers" :key="idx" style="border-top: 1px solid #f3f4f6">
            <!-- Avatar with Logo -->
            <td style="padding: 12px 20px; width: 70px">
              <img 
                :src="performer.logo" 
                :alt="performer.name"
                style="width: 32px; height: 32px; border-radius: 50%; object-fit: contain; background: #f3f4f6; padding: 4px"
              />
            </td>

            <!-- Name & Market Cap -->
            <td style="padding: 12px 8px">
              <div style="font-weight: 600; font-size: 14px; color: #080c18">
                {{ performer.name }}
              </div>
              <div style="font-weight: 400; font-size: 12px; color: #707070">
                {{ performer.cap }}
              </div>
            </td>

            <!-- Category & Date -->
            <td style="padding: 12px 8px">
              <div style="font-weight: 500; font-size: 14px; color: #080c18">
                {{ performer.category }}
              </div>
              <div style="font-weight: 400; font-size: 12px; color: #707070">
                {{ performer.date }}
              </div>
            </td>

            <!-- Price & Change -->
            <td style="padding: 12px 20px; text-align: right">
              <div style="font-weight: 600; font-size: 14px; color: #080c18">
                {{ performer.price }}
              </div>
              <div :style="getPerformerChangeStyle(performer.up)">
                {{ performer.change }}
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div
        style="padding: 14px 20px; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f3f4f6"
      >
        <span style="font-size: 13px; color: #707070">
          Showing {{ performers.length }} of 25 Results
        </span>
        <div style="display: flex; gap: 4px; align-items: center">
          <button
            @click="currentPage = Math.max(1, currentPage - 1)"
            style="background: none; border: none; cursor: pointer; color: #707070; padding: 4px 6px"
          >
            ‹
          </button>

          <button
            v-for="page in paginationPages"
            :key="page"
            @click="typeof page === 'number' && (currentPage = page)"
            :class="['pagination-btn', { active: currentPage === page }]"
          >
            {{ page }}
          </button>

          <button
            @click="currentPage = Math.min(10, currentPage + 1)"
            style="background: none; border: none; cursor: pointer; color: #707070; padding: 4px 6px"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,         // ← ADD THIS
  LineController,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,          // ← ADD THIS
  LineController,     
  Title,
  Tooltip,
  Legend,
  Filler
)

const authStore = useAuthStore()
const revenueChartRef = ref(null)
let revenueChart = null

// Computed properties
const userName = computed(() => {
  const name = authStore.user?.name || 'User'
  return name.split(' ')[0]
})

// State
const activeRange = ref('1H')
const currentPage = ref(1)

// Style helper functions
const getStatIconStyle = (color) => ({
  width: '36px',
  height: '36px',
  background: color,
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '18px',
})

const getStatBadgeStyle = (badgeUp) => ({
  background: badgeUp ? '#eefbf3' : '#fff0f0',
  color: badgeUp ? '#16a34a' : '#ef4444',
  fontSize: '11px',
  fontWeight: 600,
  padding: '3px 8px',
  borderRadius: '20px',
})

const getPerformerChangeStyle = (up) => ({
  fontWeight: 600,
  fontSize: '12px',
  color: up ? '#16a34a' : '#ef4444',
})

// Format currency function
const formatCurrency = (value) => {
  if (value >= 1000000) return `₦${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `₦${(value / 1000).toFixed(0)}K`
  return `₦${value}`
}

// Stats Data with image paths
const stats = ref([
  {
    image: new URL('@/assets/images/Revenue.png', import.meta.url).href,
    label: 'Total Revenue',
    value: '₦1.24M',
    badge: '+12.3%',
    badgeUp: true,
    color: '#eef0fd',
  },
  {
    image: new URL('@/assets/images/user.png', import.meta.url).href,
    label: 'Active Users',
    value: '8,429',
    badge: '+5.7%',
    badgeUp: true,
    color: '#eefbf3',
  },
  {
    image: new URL('@/assets/images/conversion.png', import.meta.url).href,
    label: 'Conversion',
    value: '3.8%',
    badge: '-0.4%',
    badgeUp: false,
    color: '#fef9ee',
  },
  {
    image: new URL('@/assets/images/session.png', import.meta.url).href,
    label: 'Avg Session',
    value: '4m 32s',
    badge: '+8.2%',
    badgeUp: true,
    color: '#fff0f9',
  },
])

// Revenue Chart Data
const revenueData = [
  { month: 'Jan', value: 210000 },
  { month: 'Feb', value: 350000 },
  { month: 'Mar', value: 420000 },
  { month: 'Apr', value: 390000 },
  { month: 'May', value: 580000 },
  { month: 'Jun', value: 720000 },
  { month: 'Jul', value: 850000 },
  { month: 'Aug', value: 980000 },
  { month: 'Sep', value: 1100000 },
  { month: 'Oct', value: 1050000 },
  { month: 'Nov', value: 1240000 },
]

// Team Activity Data with images
const teamActivity = ref([
  {
    user: 'Sarah Tunde',
    action: 'updated',
    item: 'Q2 Sales Dashboard',
    time: '2w ago',
    avatar: new URL('@/assets/images/Sarah.png', import.meta.url).href,
  },
  {
    user: 'Marcus Eze',
    action: 'shared',
    item: 'Customer Retention Report',
    time: '18m ago',
    avatar: new URL('@/assets/images/marcus.png', import.meta.url).href,
  },
  {
    user: 'Bella Sydney',
    action: 'created alert on',
    item: 'Revenue Threshold',
    time: '1h ago',
    avatar: new URL('@/assets/images/bella.png', import.meta.url).href,
  },
  {
    user: 'Jake Thornton',
    action: 'exported',
    item: 'User Activity Data',
    time: '2h ago',
    avatar: new URL('@/assets/images/jake.png', import.meta.url).href,
  },
  {
    user: 'Emma Walsh',
    action: 'commented on',
    item: 'Pipeline Analysis',
    time: '3h ago',
    avatar: new URL('@/assets/images/emma.png', import.meta.url).href,
  },
  {
    user: 'Liam Booth',
    action: 'updated perms for',
    item: 'Analytics Team',
    time: '5h ago',
    avatar: new URL('@/assets/images/liam.png', import.meta.url).href,
  },
])

// Time Ranges
const timeRanges = ref(['1H', '1D', '7D', '1M'])

// Top Performers Data with logo images
const performers = ref([
  {
    name: 'Bitcoin',
    cap: '₦18.7 Billions',
    category: 'Branded T-Shirts',
    date: '24 Apr 2021',
    price: '₦12,863.08',
    change: '+₦67.21 (+4.33%)',
    up: true,
    logo: new URL('@/assets/images/bitcoin 1.png', import.meta.url).href,
  },
  {
    name: 'Ethereum',
    cap: '₦27.4 Billions',
    category: 'Branded T-Shirts',
    date: '24 Apr 2021',
    price: '₦08,266.04',
    change: '+₦51.19 (+5.64%)',
    up: true,
    logo: new URL('@/assets/images/etherum 1.png', import.meta.url).href,
  },
  {
    name: 'Avalanche',
    cap: '₦12.9 Billions',
    category: 'Branded T-Shirts',
    date: '24 Apr 2021',
    price: '₦11,896.13',
    change: '-₦59.01 (-4.08%)',
    up: false,
    logo: new URL('@/assets/images/avalanche 1.png', import.meta.url).href,
  },
  {
    name: 'Dogecoin',
    cap: '₦09.5 Billions',
    category: 'Branded T-Shirts',
    date: '24 Apr 2021',
    price: '₦15,999.06',
    change: '+₦74.05 (+3.12%)',
    up: true,
    logo: new URL('@/assets/images/doge.png', import.meta.url).href,
  },
  {
    name: 'Binance',
    cap: '₦14.2 Billions',
    category: 'Branded T-Shirts',
    date: '24 Apr 2021',
    price: '₦13,786.18',
    change: '-₦81.05 (-9.22%)',
    up: false,
    logo: new URL('@/assets/images/binance-coin 1.png', import.meta.url).href,
  },
  {
    name: 'Litecoin',
    cap: '₦09.5 Billions',
    category: 'Branded T-Shirts',
    date: '24 Apr 2021',
    price: '₦10,604.27',
    change: '+₦76.12 (+4.92%)',
    up: true,
    logo: new URL('@/assets/images/litecoin 1.png', import.meta.url).href,
  },
])

// Pagination computed property
const paginationPages = computed(() => {
  const pages = []
  for (let i = 1; i <= 3; i++) {
    pages.push(i)
  }
  pages.push('...')
  pages.push(10)
  return pages
})

// Initialize Chart
onMounted(() => {
  if (revenueChartRef.value) {
    const ctx = revenueChartRef.value.getContext('2d')

    // Destroy existing chart if it exists
    if (revenueChart) {
      revenueChart.destroy()
    }

    // Create linear gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 400)
    gradient.addColorStop(0, 'rgba(37, 99, 235, 0.4)')      // Blue at top
    gradient.addColorStop(0.5, 'rgba(37, 99, 235, 0.15)')   // Lighter blue in middle
    gradient.addColorStop(1, 'rgba(37, 99, 235, 0.02)')     // Almost transparent at bottom

    revenueChart = new ChartJS(ctx, {
      type: 'line',
      data: {
        labels: revenueData.map((d) => d.month),
        datasets: [
          {
            label: 'Revenue',
            data: revenueData.map((d) => d.value),
            borderColor: '#1222c7',                          // Dark blue line
            backgroundColor: gradient,                        // Gradient fill
            fill: true,
            tension: 0.4,
            borderWidth: 3,
            pointRadius: 5,
            pointBackgroundColor: '#1222c7',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointHoverRadius: 7,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            titleFont: { size: 14, weight: 'bold' },
            bodyFont: { size: 12 },
            borderColor: '#e5e7eb',
            borderWidth: 1,
            displayColors: false,
            callbacks: {
              label: (context) => `Revenue: ${formatCurrency(context.parsed.y)}`,
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)',
              drawBorder: false,
            },
            ticks: {
              callback: (value) => formatCurrency(value),
              font: {
                size: 12,
              },
              color: '#707070',
            },
          },
          x: {
            grid: {
              display: false,
              drawBorder: false,
            },
            ticks: {
              font: {
                size: 12,
              },
              color: '#707070',
            },
          },
        },
      },
    })
  }
})

// Methods
const openNewDashboard = () => {
  console.log('Opening new dashboard modal')
  // Add logic to open modal
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

.time-range-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 12px;
  font-weight: 600;
  background: transparent;
  color: #707070;
  transition: all 0.2s ease;
}

.time-range-btn.active {
  background: #1222c7;
  color: white;
}

.pagination-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 13px;
  font-weight: 600;
  background: transparent;
  color: #707070;
  transition: all 0.2s ease;
}

.pagination-btn.active {
  background: #1222c7;
  color: white;
}

.pagination-btn:hover {
  background: #f3f4f6;
}
</style>
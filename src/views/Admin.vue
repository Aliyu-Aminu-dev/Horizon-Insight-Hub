<template>
  <div style="padding: 24px 28px; font-family: 'Plus Jakarta Sans', sans-serif">
    <!-- Header -->
    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px">
      <div>
        <h1 style="font-weight: 700; font-size: 24px; color: #080c18; margin: 0">
          Admin Dashboard
        </h1>
        <p style="font-weight: 400; font-size: 13px; color: #707070; margin: 4px 0 0">
          Last login: Today at 9:14 AM
          <span style="color: #1222c7; font-weight: 600; cursor: pointer">• Admin</span>
        </p>
      </div>
      <div style="display: flex; gap: 10px">
        <button
          style="display: flex; align-items: center; gap: 4px; border: 1px solid #e5e7eb; border-radius: 8px; padding: 8px 14px; background: white; font-size: 13px; color: #080c18; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif"
        >
          June
          <ChevronDown :size="18" class="text-gray-600 hidden md:block" />
        </button>
        <button
          style="display: flex; align-items: center; gap: 6px; border: 1px solid #e5e7eb; border-radius: 8px; padding: 8px 14px; background: white; font-size: 13px; color: #080c18; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif"
        >
        <img
          src="@/assets/images/download.png"
          alt="download"
          class="w-3 h-3 rounded-full object-cover flex-shrink-0"
        />
         Export Data
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div
      style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px"
    >
      <div
        v-for="stat in adminStats"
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
          <span :style="getStatBadgeStyle(stat.badgeUp, stat.badgeGray)">
            {{ !stat.badgeGray && (stat.badgeUp ? '↗' : '↘') }} {{ stat.badge }}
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

    <!-- Tabs -->
    <div style="display: flex; gap: 0; margin-bottom: 20px; border-bottom: 1px solid #e5e7eb">
      <button
        v-for="tab in tabs"
        :key="tab"
        @click="activeTab = tab"
        :class="['tab-btn', { active: activeTab === tab }]"
      >
        {{ tab }}
      </button>
    </div>

    <!-- Overview Tab -->
    <div v-if="activeTab === 'Overview'" style="display: grid; grid-template-columns: 1fr 320px; gap: 16px; margin-bottom: 24px">
      <!-- API Performance Chart -->
      <div
        style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #DFE3E6"
      >
        <div style="margin-bottom: 16px">
          <div style="font-weight: 700; font-size: 15px; color: #080c18">
            API Performance (24h)
          </div>
          <div style="font-weight: 400; font-size: 12px; color: #707070">
            Response time & success rate
          </div>
        </div>

        <canvas ref="apiChartRef"></canvas>
      </div>

      <!-- Statistics Donut -->
      <div
        style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #DFE3E6"
      >
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px">
          <div style="font-weight: 700; font-size: 15px; color: #080c18">
            Current Statistics
          </div>
          <button style="background: none; border: none; cursor: pointer; color: #707070">
            ⋮
          </button>
        </div>

        <canvas ref="pieChartRef" style="max-height: 180px; margin-bottom: 16px"></canvas>

        <div style="display: flex; flex-direction: column; gap: 8px">
          <div
            v-for="item in pieItems"
            :key="item.label"
            style="display: flex; justify-content: space-between; align-items: center"
          >
            <div style="display: flex; align-items: center; gap: 6px">
              <div
                :style="{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: item.color,
                }"
              />
              <span style="font-size: 12px; color: #707070">{{ item.label }}</span>
              <span style="font-size: 12px; color: #16a34a; font-weight: 600">
                ↗ {{ item.change }}%
              </span>
            </div>
            <span style="font-size: 12px; font-weight: 600; color: #080c18">
              {{ item.value }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Failed Data Syncs Table -->
    <div v-if="activeTab === 'Overview'" style="background: white; border-radius: 12px; border: 1px solid #DFE3E6; overflow: hidden">
      <div
        style="padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f3f4f6"
      >
        <div style="font-weight: 700; font-size: 15px; color: #080c18">
          Failed Data Syncs
        </div>
        <span style="font-size: 13px; color: #1222c7; font-weight: 600; cursor: pointer">
          View all sources
        </span>
      </div>

      <table style="width: 100%; border-collapse: collapse">
        <thead>
          <tr style="background: #f9fafb">
            <th
              v-for="header in syncHeaders"
              :key="header"
              style="padding: 10px 16px; text-align: left; font-size: 11px; font-weight: 700; color: #707070; letter-spacing: 0.05em"
            >
              {{ header }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(sync, idx) in failedSyncs" :key="idx" style="border-top: 1px solid #f3f4f6">
            <td style="padding: 14px 16px; font-weight: 600; font-size: 14px; color: #080c18">
              {{ sync.source }}
            </td>
            <td style="padding: 14px 16px; font-size: 13px; color: #707070">
              {{ sync.error }}
            </td>
            <td style="padding: 14px 16px; font-size: 13px; color: #707070">
              {{ sync.lastAttempt }}
            </td>
            <td style="padding: 14px 16px">
              <span
                :style="{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                  fontWeight: 600,
                  color:
                    sync.status === 'Error' ? '#ef4444' : '#f59e0b',
                }"
              >
                <span
                  :style="{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background:
                      sync.status === 'Error' ? '#ef4444' : '#f59e0b',
                    display: 'inline-block',
                  }"
                />
                {{ sync.status }}
              </span>
            </td>
            <td style="padding: 14px 16px">
              <button
                style="background: #1222c7; color: white; border: none; border-radius: 6px; padding: 6px 14px; font-size: 12px; font-weight: 600; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif"
              >
                ↺ Retry
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Users & Permissions Tab -->
    <div
      v-if="activeTab === 'Users & Permissions'"
      style="background: white; border-radius: 12px; padding: 32px; border: 1px solid #DFE3E6; text-align: center; color: #707070"
    >
      <div style="font-size: 40px; margin-bottom: 12px">🔐</div>
      <p style="font-weight: 600; font-size: 16px; color: #080c18">
        Users & Permissions
      </p>
      <p style="font-size: 14px">
        Manage team access, roles, and permissions here.
      </p>
    </div>

    <!-- Audit Log Tab -->
    <div
      v-if="activeTab === 'Audit Log'"
      style="background: white; border-radius: 12px; padding: 32px; border: 1px solid #DFE3E6; text-align: center; color: #707070"
    >
      <div style="font-size: 40px; margin-bottom: 12px">📋</div>
      <p style="font-weight: 600; font-size: 16px; color: #080c18">
        Audit Log
      </p>
      <p style="font-size: 14px">
        View all system events and user activity logs.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import {
  ChevronDown,
} from 'lucide-vue-next'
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

const apiChartRef = ref(null)
const pieChartRef = ref(null)
let apiChart = null
let pieChart = null

const activeTab = ref('Overview')

// Style helpers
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

const getStatBadgeStyle = (up, gray) => ({
  background: gray ? '#f3f4f6' : up ? '#eefbf3' : '#fff0f0',
  color: gray ? '#707070' : up ? '#16a34a' : '#ef4444',
  fontSize: '11px',
  fontWeight: 600,
  padding: '3px 8px',
  borderRadius: '20px',
})

// Data
const adminStats = ref([
  {
    image: new URL('@/assets/images/Active.png', import.meta.url).href,
    label: 'Active Users',
    value: '8,429',
    badge: '+5.7%',
    badgeUp: true,
    badgeGray: false,
    color: '#eef0fd',
  },
  {
    image: new URL('@/assets/images/API.png', import.meta.url).href,
    label: 'API Uptime',
    value: '99.7%',
    badge: '+0.2%',
    badgeUp: true,
    badgeGray: false,
    color: '#eefbf3',
  },
  {
    image: new URL('@/assets/images/Data.png', import.meta.url).href,
    label: 'Data Freshness',
    value: '1.2h',
    badge: 'On time',
    badgeUp: true,
    badgeGray: true,
    color: '#fef9ee',
  },
  {
    image: new URL('@/assets/images/Failed.png', import.meta.url).href,
    label: 'Failed Syncs',
    value: '3',
    badge: '+2 today',
    badgeUp: false,
    badgeGray: false,
    color: '#fff0f0',
  },
])

const tabs = ref(['Overview', 'Users & Permissions', 'Audit Log'])

const apiData = Array.from({ length: 22 }, (_, i) => ({
  time: `${String(i).padStart(2, '0')}:00`,
  latency: 120 + Math.sin(i * 0.7) * 40 + Math.random() * 20,
  success: 97 + Math.sin(i * 0.3) * 1.5,
}))

const pieItems = ref([
  { label: 'Raw Data', change: 43.29, value: '₦161,466.24', color: '#1222c7' },
  { label: 'Dashboard', change: 36.16, value: '₦56,411.33', color: '#22c55e' },
  { label: 'Reports', change: 40.22, value: '₦81,981.22', color: '#f97316' },
])

const failedSyncs = ref([
  {
    source: 'Salesforce CRM',
    error: 'OAuth token expired',
    lastAttempt: '10m ago',
    status: 'Error',
  },
  {
    source: 'Google Analytics',
    error: 'Rate limit exceeded',
    lastAttempt: '35m ago',
    status: 'Error',
  },
  {
    source: 'PostgreSQL DB',
    error: 'Connection timeout',
    lastAttempt: '2h ago',
    status: 'Warning',
  },
])

const syncHeaders = ['DATA SOURCE', 'ERROR', 'LAST ATTEMPT', 'STATUS', 'ACTION']

// Initialize charts
onMounted(() => {
  // API Performance Chart
  if (apiChartRef.value) {
    const ctx = apiChartRef.value.getContext('2d')

    if (apiChart) {
      apiChart.destroy()
    }

    apiChart = new ChartJS(ctx, {
      type: 'line',
      data: {
        labels: apiData.map((d) => d.time),
        datasets: [
          {
            yAxisID: 'y',
            label: 'Latency (ms)',
            data: apiData.map((d) => d.latency),
            borderColor: '#06b6d4',
            backgroundColor: 'rgba(6, 182, 212, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 0,
            fill: true,
          },
          {
            yAxisID: 'y1',
            label: 'Success %',
            data: apiData.map((d) => d.success),
            borderColor: '#22c55e',
            backgroundColor: 'rgba(34, 197, 94, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 0,
            fill: true,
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
            display: true,
            position: 'top',
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
          },
        },
        scales: {
          y: {
            type: 'linear',
            display: true,
            position: 'left',
            grid: {
              color: 'rgba(0, 0, 0, 0.05)',
            },
          },
          y1: {
            type: 'linear',
            display: true,
            position: 'right',
            grid: {
              drawOnChartArea: false,
            },
          },
          x: {
            grid: {
              display: false,
            },
          },
        },
      },
    })
  }

  // Pie Chart
  if (pieChartRef.value) {
    const ctx = pieChartRef.value.getContext('2d')

    if (pieChart) {
      pieChart.destroy()
    }

    pieChart = new ChartJS(ctx, {
      type: 'doughnut',
      data: {
        labels: pieItems.value.map((d) => d.label),
        datasets: [
          {
            data: pieItems.value.map((d) => d.change),
            backgroundColor: ['#1222c7', '#22c55e', '#f97316', '#a78bfa'],
            borderColor: 'white',
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label: (context) => `${context.parsed}%`,
            },
          },
        },
      },
    })
  }
})
</script>

<style scoped>
.tab-btn {
  padding: 10px 16px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #707070;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  transition: all 0.2s ease;
}

.tab-btn.active {
  font-weight: 600;
  color: #1222c7;
  border-bottom-color: #1222c7;
}

/* Smooth transitions */
</style>
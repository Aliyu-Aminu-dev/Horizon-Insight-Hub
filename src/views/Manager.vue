<template>
  <div style="padding: 24px 28px; font-family: 'Plus Jakarta Sans', sans-serif">
    <!-- Header -->
    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px">
      <div>
        <h1 style="font-weight: 700; font-size: 24px; color: #080c18; margin: 0">
          Manager Dashboard
        </h1>
        <p style="font-weight: 400; font-size: 13px; color: #707070; margin: 4px 0 0">
          Team performance & deal pipeline • June 2025
        </p>
      </div>
      <div style="display: flex; gap: 10px">
        <button
          style="display: flex; align-items: center; gap: 4px; border: 1px solid #DFE3E6; border-radius: 8px; padding: 8px 14px; background: white; font-size: 13px; color: #080c18; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif"
        >
          June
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
        <button
          style="display: flex; align-items: center; gap: 6px; border: 1px solid #DFE3E6; border-radius: 8px; padding: 8px 14px; background: white; font-size: 13px; color: #080c18; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif"
        >
          ⬇ Export Data
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div
      style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px"
    >
      <div
        v-for="stat in managerStats"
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
          <span :style="getStatBadgeStyle(stat.up)">
            {{ stat.up ? '↗' : '↘' }} {{ stat.badge }}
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

    <!-- Team Performance Chart -->
    <div
      style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #DFE3E6; margin-bottom: 24px"
    >
      <div
        style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px"
      >
        <div>
          <div style="font-weight: 700; font-size: 15px; color: #080c18">
            Team Performance vs. Target
          </div>
          <div style="font-weight: 400; font-size: 12px; color: #707070">
            Revenue in ₦K · June 2025
          </div>
        </div>
        <div style="display: flex; gap: 16px; font-size: 12px; color: #707070">
          <span style="display: flex; align-items: center; gap: 4px">
            <span
              style="width: 12px; height: 3px; background: #1222c7; display: inline-block; border-radius: 2px"
            />
            Actual
          </span>
          <span style="display: flex; align-items: center; gap: 4px">
            <span
              style="width: 12px; height: 3px; background: #22c55e; display: inline-block; border-radius: 2px"
            />
            Target
          </span>
          <span style="display: flex; align-items: center; gap: 4px">
            <span
              style="width: 12px; height: 3px; background: #f59e0b; display: inline-block; border-radius: 2px"
            />
            Pipeline
          </span>
        </div>
      </div>

      <!-- Chart Container with defined height -->
      <div style="position: relative; width: 100%; height: 300px">
        <canvas ref="teamChartRef" style="display: block"></canvas>
      </div>
    </div>

    <!-- Pipeline + Individual Performance -->
    <div style="display: grid; grid-template-columns: 300px 1fr; gap: 16px">
      <!-- Sales Pipeline -->
      <div
        style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #DFE3E6"
      >
        <div style="font-weight: 700; font-size: 15px; color: #080c18; margin-bottom: 16px">
          Sales Pipeline
        </div>
        <div style="display: flex; flex-direction: column; gap: 12px">
          <div v-for="(stage, idx) in pipeline" :key="idx">
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px">
              <span style="font-size: 13px; color: #707070">{{ stage.stage }}</span>
              <span style="font-size: 12px; color: #ababab">{{ stage.deals }} deals</span>
            </div>
            <div
              style="position: relative; height: 28px; border-radius: 6px; overflow: hidden; background: #f3f4f6"
            >
              <div
                :style="{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  height: '100%',
                  width: `${stage.pct}%`,
                  background: '#1222c7',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: '8px',
                }"
              >
                <span style="font-size: 12px; font-weight: 700; color: white">
                  {{ stage.value }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div
          style="margin-top: 16px; padding-top: 12px; border-top: 1px solid #f3f4f6"
        >
          <div style="font-size: 12px; color: #707070; margin-bottom: 4px">
            OVERALL CONVERSION
          </div>
          <div style="font-weight: 700; font-size: 22px; color: #1222c7">
            19.4%
          </div>
        </div>
      </div>

      <!-- Individual Performance Table -->
      <div
        style="background: white; border-radius: 12px; border: 1px solid #DFE3E6; overflow: hidden"
      >
        <div
          style="padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f3f4f6"
        >
          <div style="font-weight: 700; font-size: 15px; color: #080c18">
            Individual Performance
          </div>
          <button
            style="display: flex; align-items: center; gap: 6px; background: #1222c7; border: none; border-radius: 8px; padding: 8px 14px; color: white; font-size: 13px; font-weight: 600; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif"
          >
            ⬇ Export
          </button>
        </div>

        <table style="width: 100%; border-collapse: collapse">
          <thead>
            <tr style="background: #f9fafb">
              <th
                v-for="header in tableHeaders"
                :key="header"
                style="padding: 10px 14px; text-align: left; font-size: 11px; font-weight: 700; color: #707070; letter-spacing: 0.05em"
              >
                {{ header }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(person, idx) in individuals"
              :key="idx"
              style="border-top: 1px solid #f3f4f6"
            >
              <!-- Avatar Column -->
              <td style="padding: 12px 14px; width: 40px">
                <img 
                  :src="person.avatar" 
                  :alt="person.name"
                  style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover"
                />
              </td>

              <!-- Name -->
              <td
                style="padding: 12px 14px; font-weight: 600; font-size: 14px; color: #080c18"
              >
                {{ person.name }}
              </td>

              <!-- Revenue -->
              <td style="padding: 12px 14px; font-size: 13px; font-weight: 500; color: #080c18">
                {{ person.revenue }}
              </td>

              <!-- Target Bar -->
              <td style="padding: 12px 14px">
                <TargetBar :pct="person.target" :up="person.target >= 100" />
              </td>

              <!-- Deals -->
              <td style="padding: 12px 14px; font-size: 13px; color: #707070">
                {{ person.deals }}
              </td>

              <!-- Pipeline -->
              <td style="padding: 12px 14px; font-size: 13px; color: #707070">
                {{ person.pipe }}
              </td>

              <!-- Activity -->
              <td style="padding: 12px 14px; font-size: 13px; color: #707070">
                {{ person.activity }}
              </td>

              <!-- Status -->
              <td style="padding: 12px 14px">
                <span
                  :style="{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: statusColors[person.status],
                    display: 'inline-block',
                  }"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import TargetBar from '@/components/TargetBar.vue'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const teamChartRef = ref(null)
let teamChart = null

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

const getStatBadgeStyle = (up) => ({
  background: up ? '#eefbf3' : '#fef9ee',
  color: up ? '#16a34a' : '#f59e0b',
  fontSize: '11px',
  fontWeight: 600,
  padding: '3px 8px',
  borderRadius: '20px',
})

const statusColors = {
  green: '#22c55e',
  yellow: '#f59e0b',
  red: '#ef4444',
}

// Data
const managerStats = ref([
  {
    image: new URL('@/assets/images/Revenue2.png', import.meta.url).href,
    label: 'Revenue This Month',
    value: '₦1.01M',
    badge: '+8.4%',
    up: true,
    color: '#eef0fd',
  },
  {
    image: new URL('@/assets/images/Target.png', import.meta.url).href,
    label: 'vs. Target',
    value: '96.3%',
    badge: '-3.7%',
    up: false,
    color: '#fef9ee',
  },
  {
    image: new URL('@/assets/images/Pipeline.png', import.meta.url).href,
    label: 'Pipeline Value',
    value: '₦4.2M',
    badge: '+14.2%',
    up: true,
    color: '#eefbf3',
  },
  {
    image: new URL('@/assets/images/Win.png', import.meta.url).href,
    label: 'Win Rate',
    value: '28.9%',
    badge: '+1.2%',
    up: true,
    color: '#fff0f9',
  },
])

const teamData = [
  { name: 'Sarah T.', actual: 15600, target: 22400, pipeline: 19200 },
  { name: 'Marcus E.', actual: 13200, target: 18000, pipeline: 16800 },
  { name: 'Bella S.', actual: 17800, target: 23800, pipeline: 21600 },
  { name: 'Jake T.', actual: 5600, target: 16200, pipeline: 15800 },
  { name: 'Emma W.', actual: 16300, target: 16800, pipeline: 20600 },
  { name: 'Liam B.', actual: 20300, target: 19200, pipeline: 11400 },
]

const pipeline = ref([
  { stage: 'Prospecting', value: '₦4.2M', deals: 124, pct: 85 },
  { stage: 'Qualification', value: '₦2.8M', deals: 83, pct: 65 },
  { stage: 'Proposal', value: '₦1.9M', deals: 57, pct: 50 },
  { stage: 'Negotiation', value: '₦1.2M', deals: 36, pct: 38 },
  { stage: 'Closed Won', value: '₦780K', deals: 24, pct: 22 },
])

const individuals = ref([
  {
    name: 'Sarah T.',
    avatar: new URL('@/assets/images/sarah.png', import.meta.url).href,
    revenue: '₦182K',
    target: 113.8,
    deals: 10,
    pipe: '₦254K',
    activity: 'Sales Dashboard',
    status: 'green',
  },
  {
    name: 'Marcus E.',
    avatar: new URL('@/assets/images/marcus.png', import.meta.url).href,
    revenue: '₦145K',
    target: 89.6,
    deals: 8,
    pipe: '₦203K',
    activity: 'Customer Report',
    status: 'yellow',
  },
  {
    name: 'Bella S.',
    avatar: new URL('@/assets/images/bella.png', import.meta.url).href,
    revenue: '₦198K',
    target: 123.8,
    deals: 11,
    pipe: '₦277K',
    activity: 'Revenue Threshold',
    status: 'green',
  },
  {
    name: 'Jake T.',
    avatar: new URL('@/assets/images/jake.png', import.meta.url).href,
    revenue: '₦112K',
    target: 70.0,
    deals: 6,
    pipe: '₦156K',
    activity: 'User Activity Data',
    status: 'red',
  },
  {
    name: 'Emma W.',
    avatar: new URL('@/assets/images/emma.png', import.meta.url).href,
    revenue: '₦167K',
    target: 104.4,
    deals: 9,
    pipe: '₦233K',
    activity: 'Pipeline Analysis',
    status: 'green',
  },
  {
    name: 'Liam B.',
    avatar: new URL('@/assets/images/liam.png', import.meta.url).href,
    revenue: '₦203K',
    target: 126.9,
    deals: 11,
    pipe: '₦284K',
    activity: 'Analytics Team',
    status: 'green',
  },
])

const tableHeaders = [
  'AVATAR',
  'NAME',
  'REVENUE',
  '% OF TARGET',
  'DEALS',
  'PIPELINE',
  'LAST ACTIVITY',
  'STATUS',
]

// Initialize chart
onMounted(() => {
  if (teamChartRef.value) {
    const ctx = teamChartRef.value.getContext('2d')

    if (teamChart) {
      teamChart.destroy()
    }

    teamChart = new ChartJS(ctx, {
      type: 'bar',
      data: {
        labels: teamData.map((d) => d.name),
        datasets: [
          {
            label: 'Actual',
            data: teamData.map((d) => d.actual),
            backgroundColor: '#1222c7',
            borderRadius: 4,
            borderSkipped: false,
          },
          {
            label: 'Target',
            data: teamData.map((d) => d.target),
            backgroundColor: '#22c55e',
            borderRadius: 4,
            borderSkipped: false,
          },
          {
            label: 'Pipeline',
            data: teamData.map((d) => d.pipeline),
            backgroundColor: '#f59e0b',
            borderRadius: 4,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            titleFont: { size: 14 },
            bodyFont: { size: 12 },
            callbacks: {
              label: (context) => `₦${(context.parsed.y / 1000).toFixed(1)}K`,
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)',
            },
            ticks: {
              callback: (value) => `₦${(value / 1000).toFixed(0)}K`,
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
})
</script>

<style scoped>
/* Smooth transitions */
</style>
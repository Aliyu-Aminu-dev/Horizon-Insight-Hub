<template>
  <div style="padding: 24px 28px; font-family: 'Plus Jakarta Sans', sans-serif">
    <!-- Header -->
    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px">
      <div>
        <h1 style="font-weight: 700; font-size: 24px; color: #080c18; margin: 0">
          Analyst Dashboard
        </h1>
        <p style="font-weight: 400; font-size: 13px; color: #707070; margin: 4px 0 0">
          Deep-dive analytics • cohort analysis • attribution
        </p>
      </div>
      <div style="display: flex; gap: 10px">
        <button
          style="display: flex; align-items: center; gap: 4px; border: 1px solid #e5e7eb; border-radius: 8px; padding: 8px 14px; background: white; font-size: 13px; color: #080c18; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif"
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
          style="display: flex; align-items: center; gap: 6px; border: 1px solid #e5e7eb; border-radius: 8px; padding: 8px 14px; background: white; font-size: 13px; color: #080c18; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif"
        >
          ⬇ Export Data
        </button>
      </div>
    </div>

    <!-- Row 1: Funnel + Cohort -->
    <div style="display: grid; grid-template-columns: 360px 1fr; gap: 16px; margin-bottom: 16px">
      <!-- Conversion Funnel -->
      <div
        style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #f3f4f6"
      >
        <div style="font-weight: 700; font-size: 15px; color: #080c18; margin-bottom: 16px">
          Conversion Funnel
        </div>
        <div style="display: flex; flex-direction: column; gap: 6px">
          <div v-for="(step, idx) in funnelData" :key="idx">
            <div
              v-if="step.drop"
              style="text-align: right; font-size: 11px; font-weight: 600; color: #ef4444; margin-bottom: 2px"
            >
              {{ step.drop }}
            </div>
            <div
              style="position: relative; height: 36px; border-radius: 6px; overflow: hidden; background: #f3f4f6"
            >
              <div
                :style="{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  height: '100%',
                  width: `${step.pct}%`,
                  background: '#1222c7',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 10px',
                }"
              >
                <span style="font-size: 13px; font-weight: 600; color: white">
                  {{ step.label }}
                </span>
                <span style="font-size: 12px; font-weight: 700; color: white">
                  {{ step.value.toLocaleString() }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Cohort Retention -->
      <div
        style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #f3f4f6"
      >
        <div style="font-weight: 700; font-size: 15px; color: #080c18">
          Cohort Retention
        </div>
        <div style="font-weight: 400; font-size: 12px; color: #707070; margin-bottom: 12px">
          % of users retained by day since signup
        </div>
        <canvas ref="cohortChartRef"></canvas>
      </div>
    </div>

    <!-- Row 2: Attribution + Segment Performance -->
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px">
      <!-- Attribution Analysis -->
      <div
        style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #f3f4f6"
      >
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px">
          <div style="font-weight: 700; font-size: 15px; color: #080c18">
            Attribution Analysis
          </div>
          <div style="display: flex; gap: 4px">
            <button
              v-for="tab in attrTabs"
              :key="tab"
              @click="attrModel = tab"
              :class="['attr-tab-btn', { active: attrModel === tab }]"
            >
              {{ tab }}
            </button>
          </div>
        </div>
        <canvas ref="attributionChartRef"></canvas>
      </div>

      <!-- Segment Performance Table -->
      <div
        style="background: white; border-radius: 12px; border: 1px solid #f3f4f6; overflow: hidden"
      >
        <div
          style="padding: 16px 20px; font-weight: 700; font-size: 15px; color: #080c18; border-bottom: 1px solid #f3f4f6"
        >
          Segment Performance
        </div>

        <table style="width: 100%; border-collapse: collapse">
          <thead>
            <tr style="background: #f9fafb">
              <th
                v-for="header in ['SEGMENT', 'SIZE', 'CONV.', 'LTV', 'CHURN']"
                :key="header"
                style="padding: 8px 14px; text-align: left; font-size: 11px; font-weight: 700; color: #707070"
              >
                {{ header }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(segment, idx) in segments" :key="idx" style="border-top: 1px solid #f3f4f6">
              <td style="padding: 10px 14px; font-weight: 600; font-size: 13px; color: #080c18">
                {{ segment.name }}
                <span
                  :style="getSegmentBadgeStyle(segment.convUp)"
                >
                  {{ segment.convUp ? '↗' : '↘' }}
                </span>
              </td>
              <td style="padding: 10px 14px; font-size: 13px; color: #707070">
                {{ segment.size }}
              </td>
              <td style="padding: 10px 14px; font-size: 13px; font-weight: 600; color: #22c55e">
                {{ segment.conv }}
              </td>
              <td style="padding: 10px 14px; font-size: 13px; color: #080c18">
                {{ segment.ltv }}
              </td>
              <td
                style="padding: 10px 14px; font-size: 13px; font-weight: 600; color: #ef4444"
              >
                {{ segment.churn }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Row 3: Data Quality + Time Series -->
    <div style="display: grid; grid-template-columns: 360px 1fr; gap: 16px">
      <!-- Data Quality Status -->
      <div
        style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #f3f4f6"
      >
        <div style="font-weight: 700; font-size: 15px; color: #080c18; margin-bottom: 16px">
          Data Quality Status
        </div>
        <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px">
          <div
            v-for="item in dataQuality"
            :key="item.label"
            style="display: flex; justify-content: space-between; align-items: center"
          >
            <div style="display: flex; align-items: center; gap: 8px">
              <span
                :style="getQualityIndicatorStyle(item.status)"
              />
              <span style="font-size: 13px; color: #707070">{{ item.label }}</span>
            </div>
            <span style="font-size: 13px; font-weight: 500; color: #080c18">
              {{ item.value }}
            </span>
          </div>
        </div>
        <button
          style="width: 100%; background: #1222c7; color: white; border: none; border-radius: 8px; padding: 10px; font-size: 13px; font-weight: 600; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif"
        >
          View Full Quality Report
        </button>
      </div>

      <!-- Time Series Comparison -->
      <div
        style="background: white; border-radius: 12px; padding: 20px; border: 1px solid #f3f4f6"
      >
        <div style="font-weight: 700; font-size: 15px; color: #080c18; margin-bottom: 12px">
          Time-Series Comparison
        </div>
        <canvas ref="timeSeriesChartRef"></canvas>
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
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const cohortChartRef = ref(null)
const attributionChartRef = ref(null)
const timeSeriesChartRef = ref(null)

let cohortChart = null
let attributionChart = null
let timeSeriesChart = null

const attrModel = ref('First Touch')
const attrTabs = ['First Touch', 'Linear', 'Time Decay']

// Style helpers
const getSegmentBadgeStyle = (convUp) => ({
  fontSize: '11px',
  color: convUp ? '#16a34a' : '#ef4444',
  marginLeft: '4px',
})

const getQualityIndicatorStyle = (status) => ({
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  background: status === 'green' ? '#22c55e' : '#f59e0b',
  display: 'inline-block',
})

// Data
const funnelData = ref([
  { label: 'Page Visit', value: 124800, pct: 100, drop: null },
  { label: 'Signup', value: 19720, pct: 15.8, drop: '-85.0%' },
  { label: 'Activation', value: 8638, pct: 6.9, drop: '-53.8%' },
  { label: 'Purchase', value: 2340, pct: 1.9, drop: '-74.1%' },
  { label: 'Retention', value: 1178, pct: 0.9, drop: '-47.8%' },
])

const cohortData = [
  { day: 'Day 0', jan: 100, feb: 100, mar: 100 },
  { day: 'Day 1', jan: 78, feb: 82, mar: 80 },
  { day: 'Day 7', jan: 55, feb: 60, mar: 58 },
  { day: 'Day 14', jan: 42, feb: 48, mar: 44 },
  { day: 'Day 30', jan: 30, feb: 35, mar: 32 },
  { day: 'Day 60', jan: 22, feb: 26, mar: 23 },
  { day: 'Day 90', jan: 16, feb: 20, mar: 15 },
]

const attributionData = [
  { channel: 'Organic', value: 35 },
  { channel: 'Paid Search', value: 28 },
  { channel: 'Social', value: 20 },
  { channel: 'Email', value: 12 },
  { channel: 'Direct', value: 14 },
]

const segments = ref([
  {
    name: 'Enterprise',
    size: '2,840',
    conv: '18.4%',
    ltv: '₦48,200',
    churn: '2.1%',
    convUp: true,
  },
  {
    name: 'Mid-Market',
    size: '8,120',
    conv: '12.7%',
    ltv: '₦18,600',
    churn: '4.8%',
    convUp: true,
  },
  {
    name: 'SMB',
    size: '31,400',
    conv: '6.2%',
    ltv: '₦4,200',
    churn: '9.3%',
    convUp: false,
  },
  {
    name: 'Freemium',
    size: '124,800',
    conv: '1.8%',
    ltv: '₦840',
    churn: '22.7%',
    convUp: false,
  },
  {
    name: 'Startup',
    size: '6,700',
    conv: '8.9%',
    ltv: '₦7,800',
    churn: '12.1%',
    convUp: true,
  },
])

const dataQuality = ref([
  { label: 'Last Sync', value: '4 min ago', status: 'green' },
  { label: 'Data Freshness', value: 'Current', status: 'green' },
  { label: 'Missing Fields', value: '127 records', status: 'yellow' },
  { label: 'Anomalies', value: '3 flagged', status: 'yellow' },
  { label: 'Schema Drift', value: 'None detected', status: 'green' },
])

const timeSeries = [
  { month: 'Jan', revenue: 700000, users: 4200 },
  { month: 'Feb', revenue: 760000, users: 5100 },
  { month: 'Mar', revenue: 800000, users: 5800 },
  { month: 'Apr', revenue: 920000, users: 7100 },
  { month: 'May', revenue: 1050000, users: 8400 },
  { month: 'Jun', revenue: 1350000, users: 9800 },
]

// Initialize charts
onMounted(() => {
  // Cohort Chart
  if (cohortChartRef.value) {
    const ctx = cohortChartRef.value.getContext('2d')
    if (cohortChart) cohortChart.destroy()

    cohortChart = new ChartJS(ctx, {
      type: 'line',
      data: {
        labels: cohortData.map((d) => d.day),
        datasets: [
          {
            label: "Jan '25",
            data: cohortData.map((d) => d.jan),
            borderColor: '#1222c7',
            backgroundColor: 'rgba(18, 34, 199, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 3,
            fill: true,
          },
          {
            label: "Feb '25",
            data: cohortData.map((d) => d.feb),
            borderColor: '#22c55e',
            backgroundColor: 'rgba(34, 197, 94, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 3,
            fill: true,
          },
          {
            label: "Mar '25",
            data: cohortData.map((d) => d.mar),
            borderColor: '#f97316',
            backgroundColor: 'rgba(249, 115, 22, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 3,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { font: { size: 11 } },
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            callbacks: {
              label: (context) => `${context.parsed.y}%`,
            },
          },
        },
        scales: {
          y: {
            min: 0,
            max: 100,
            grid: { color: 'rgba(0, 0, 0, 0.05)' },
            ticks: { callback: (v) => `${v}%` },
          },
          x: {
            grid: { display: false },
          },
        },
      },
    })
  }

  // Attribution Chart
  if (attributionChartRef.value) {
    const ctx = attributionChartRef.value.getContext('2d')
    if (attributionChart) attributionChart.destroy()

    attributionChart = new ChartJS(ctx, {
      type: 'bar',
      data: {
        labels: attributionData.map((d) => d.channel),
        datasets: [
          {
            label: 'Attribution %',
            data: attributionData.map((d) => d.value),
            backgroundColor: '#1222c7',
            borderRadius: 4,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => `${context.parsed.x}%`,
            },
          },
        },
        scales: {
          x: {
            grid: { color: 'rgba(0, 0, 0, 0.05)' },
            max: 40,
            ticks: { callback: (v) => `${v}%` },
          },
          y: {
            grid: { display: false },
          },
        },
      },
    })
  }

  // Time Series Chart
  if (timeSeriesChartRef.value) {
    const ctx = timeSeriesChartRef.value.getContext('2d')
    if (timeSeriesChart) timeSeriesChart.destroy()

    timeSeriesChart = new ChartJS(ctx, {
      type: 'line',
      data: {
        labels: timeSeries.map((d) => d.month),
        datasets: [
          {
            yAxisID: 'y',
            label: 'Revenue (₦K)',
            data: timeSeries.map((d) => d.revenue / 1000),
            borderColor: '#06b6d4',
            backgroundColor: 'rgba(6, 182, 212, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true,
            pointRadius: 4,
          },
          {
            yAxisID: 'y1',
            label: 'Active Users',
            data: timeSeries.map((d) => d.users),
            borderColor: '#22c55e',
            backgroundColor: 'rgba(34, 197, 94, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true,
            pointRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'bottom',
            labels: { font: { size: 11 } },
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
          },
        },
        scales: {
          y: {
            type: 'linear',
            position: 'left',
            grid: { color: 'rgba(0, 0, 0, 0.05)' },
            ticks: { callback: (v) => `₦${v}K` },
          },
          y1: {
            type: 'linear',
            position: 'right',
            grid: { drawOnChartArea: false },
          },
          x: {
            grid: { display: false },
          },
        },
      },
    })
  }
})
</script>

<style scoped>
.attr-tab-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 12px;
  font-weight: 500;
  background: white;
  color: #707070;
  transition: all 0.2s ease;
}

.attr-tab-btn.active {
  background: #eef0fd;
  color: #1222c7;
  border-color: #1222c7;
}

.attr-tab-btn:hover {
  border-color: #d1d5db;
}
</style>
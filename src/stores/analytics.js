import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'

export const useAnalyticsStore = defineStore('analytics', () => {
  const dashboards = ref([])
  const currentDashboard = ref(null)
  const metrics = ref([])
  const loading = ref(false)

  const fetchDashboards = async () => {
    loading.value = true
    try {
      const response = await api.get('/dashboards')
      dashboards.value = response.data
    } catch (err) {
      console.error('Failed to fetch dashboards:', err)
    } finally {
      loading.value = false
    }
  }

  const fetchMetrics = async (dashboardId) => {
    loading.value = true
    try {
      const response = await api.get(`/dashboards/${dashboardId}/metrics`)
      metrics.value = response.data
      currentDashboard.value = dashboardId
    } catch (err) {
      console.error('Failed to fetch metrics:', err)
    } finally {
      loading.value = false
    }
  }

  const saveDashboard = async (dashboard) => {
    try {
      const response = await api.post('/dashboards', dashboard)
      dashboards.value.push(response.data)
      return response.data
    } catch (err) {
      console.error('Failed to save dashboard:', err)
      throw err
    }
  }

  return {
    dashboards,
    currentDashboard,
    metrics,
    loading,
    fetchDashboards,
    fetchMetrics,
    saveDashboard
  }
})
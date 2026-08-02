import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'

export const useUserStore = defineStore('user', () => {
  const userRole = ref('user') // 'user', 'manager', 'admin'
  const permissions = ref([])
  const loading = ref(false)

  const fetchUserRole = async () => {
    loading.value = true
    try {
      const response = await api.get('/user/role')
      userRole.value = response.data.role
      permissions.value = response.data.permissions
    } catch (err) {
      console.error('Failed to fetch user role:', err)
    } finally {
      loading.value = false
    }
  }

  const hasPermission = (permission) => {
    return permissions.value.includes(permission)
  }

  return {
    userRole,
    permissions,
    loading,
    fetchUserRole,
    hasPermission
  }
})
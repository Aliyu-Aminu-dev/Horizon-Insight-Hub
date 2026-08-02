import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const userRole = ref('user') // 'user', 'manager', 'admin'
  const permissions = ref(['read', 'write'])
  const loading = ref(false)

  const fetchUserRole = async () => {
    loading.value = true
    try {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 500))
      
      userRole.value = 'user'
      permissions.value = ['read', 'write']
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
    hasPermission,
  }
})
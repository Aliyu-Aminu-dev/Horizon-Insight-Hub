import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const userRole = ref('admin') // All users are admin now
  const permissions = ref(['read', 'write', 'delete', 'admin'])
  const loading = ref(false)

  const fetchUserRole = async () => {
    loading.value = true
    try {
      await new Promise((resolve) => setTimeout(resolve, 300))
      userRole.value = 'admin'
      permissions.value = ['read', 'write', 'delete', 'admin']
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
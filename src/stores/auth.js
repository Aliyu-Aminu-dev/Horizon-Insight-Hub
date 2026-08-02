import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)
  const user = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Mock login - Replace with your API
  const login = async (email, password) => {
    loading.value = true
    error.value = null
    try {
      // Replace with actual API call
      const response = await api.post('/auth/login', { email, password })
      const { token, user: userData } = response.data
      
      localStorage.setItem('authToken', token)
      user.value = userData
      isAuthenticated.value = true
      
      return true
    } catch (err) {
      error.value = err.response?.data?.message || 'Login failed'
      return false
    } finally {
      loading.value = false
    }
  }

  const signup = async (email, password, name) => {
    loading.value = true
    error.value = null
    try {
      const response = await api.post('/auth/signup', { 
        email, 
        password, 
        name 
      })
      const { token, user: userData } = response.data
      
      localStorage.setItem('authToken', token)
      user.value = userData
      isAuthenticated.value = true
      
      return true
    } catch (err) {
      error.value = err.response?.data?.message || 'Signup failed'
      return false
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    user.value = null
    isAuthenticated.value = false
  }

  const checkAuth = () => {
    const token = localStorage.getItem('authToken')
    if (token) {
      isAuthenticated.value = true
      // Optionally verify token with backend
    }
  }

  return {
    isAuthenticated,
    user,
    loading,
    error,
    login,
    signup,
    logout,
    checkAuth
  }
})
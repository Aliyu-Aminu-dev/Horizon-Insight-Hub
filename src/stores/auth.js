import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)
  const user = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const login = async (email, password) => {
    loading.value = true
    error.value = null
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800))

      // Mock validation
      if (!email || !password) {
        error.value = 'Email and password required'
        return false
      }

      // Mock user data
      const mockUser = {
        id: '1',
        name: 'John Doe',
        email: email,
        role: 'user',
      }

      // Mock token
      const mockToken = 'mock-token-' + Date.now()

      localStorage.setItem('authToken', mockToken)
      localStorage.setItem('user', JSON.stringify(mockUser))
      
      user.value = mockUser
      isAuthenticated.value = true

      console.log('✅ Mock login successful')
      return true
    } catch (err) {
      error.value = 'Login failed'
      console.error('Login error:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  const signup = async (email, password, name) => {
    loading.value = true
    error.value = null
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 900))

      // Mock validation
      if (!email || !password || !name) {
        error.value = 'All fields required'
        return false
      }

      if (password.length < 8) {
        error.value = 'Password must be 8+ characters'
        return false
      }

      // Mock user data
      const mockUser = {
        id: '1',
        name: name,
        email: email,
        role: 'user',
      }

      // Mock token
      const mockToken = 'mock-token-' + Date.now()

      localStorage.setItem('authToken', mockToken)
      localStorage.setItem('user', JSON.stringify(mockUser))
      
      user.value = mockUser
      isAuthenticated.value = true

      console.log('✅ Mock signup successful')
      return true
    } catch (err) {
      error.value = 'Signup failed'
      console.error('Signup error:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
    user.value = null
    isAuthenticated.value = false
    console.log('✅ Logout successful')
  }

  const checkAuth = () => {
    const token = localStorage.getItem('authToken')
    const storedUser = localStorage.getItem('user')
    
    if (token && storedUser) {
      isAuthenticated.value = true
      user.value = JSON.parse(storedUser)
      console.log('✅ Auth restored from storage')
    } else {
      isAuthenticated.value = false
      user.value = null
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
    checkAuth,
  }
})
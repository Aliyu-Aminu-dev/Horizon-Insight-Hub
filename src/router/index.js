import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  // Auth Routes
  {
    path: '/signin',
    name: 'SignIn',
    component: () => import('@/views/auth/SignIn.vue'),
    meta: { requiresGuest: true }
  },
  {
    path: '/signup',
    name: 'SignUp',
    component: () => import('@/views/auth/SignUp.vue'),
    meta: { requiresGuest: true }
  },
  {
    path: '/forgot-password',
    name: 'ForgotPassword',
    component: () => import('@/views/auth/ForgotPassword.vue'),
    meta: { requiresGuest: true }
  },
  {
    path: '/sso',
    name: 'SSO',
    component: () => import('@/views/auth/SSO.vue'),
    meta: { requiresGuest: true }
  },

  // Main Routes
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/analytics',
    name: 'Analytics',
    component: () => import('@/views/Analytics.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/manager',
    name: 'Manager',
    component: () => import('@/views/Manager.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('@/views/Admin.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/builder',
    name: 'Builder',
    component: () => import('@/views/Builder.vue'),
    meta: { requiresAuth: true }
  },

  // Settings Routes
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('@/views/Settings/Settings.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/settings/preferences'
      },
      {
        path: 'preferences',
        name: 'SettingsPreferences',
        component: () => import('@/views/Settings/Preferences.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'notifications',
        name: 'SettingsNotifications',
        component: () => import('@/views/Settings/Notifications.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'users',
        name: 'SettingsUserManagement',
        component: () => import('@/views/Settings/UserManagement.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'datasources',
        name: 'SettingsDataSources',
        component: () => import('@/views/Settings/DataSources.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'permissions',
        name: 'SettingsPermissions',
        component: () => import('@/views/Settings/Permissions.vue'),
        meta: { requiresAuth: true }
      }
    ]
  },

  // Support
  {
    path: '/support',
    name: 'Support',
    component: () => import('@/views/Support.vue'),
    meta: { requiresAuth: true }
  },

  // 404
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation Guard
router.beforeEach((to) => {
  const authStore = useAuthStore()
  authStore.checkAuth()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return '/signin'
  }

  if (to.meta.requiresGuest && authStore.isAuthenticated) {
    return '/'
  }
})

// After navigation
router.afterEach(() => {
  setTimeout(() => {
    const main = document.querySelector('main')
    if (main) {
      main.scrollTop = 0
    }
  }, 0)
})

export default router
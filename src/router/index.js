import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useUserStore } from '@/stores/user'

const routes = [
  // Auth Routes (No Layout)
  {
    path: '/signup',
    name: 'SignUp',
    component: () => import('@/views/auth/SignUp.vue'),
    meta: { requiresGuest: true }
  },
  {
    path: '/signin',
    name: 'SignIn',
    component: () => import('@/views/auth/SignIn.vue'),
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

  // Main App Routes (With Layout)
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
    meta: { requiresAuth: true, roles: ['user', 'manager', 'admin'] }
  },
  {
    path: '/manager',
    name: 'Manager',
    component: () => import('@/views/Manager.vue'),
    meta: { requiresAuth: true, roles: ['manager', 'admin'] }
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('@/views/Admin.vue'),
    meta: { requiresAuth: true, roles: ['admin'] }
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
    component: () => import('@/views/Settings/Settings.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: 'profile'
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/Settings/Profile.vue')
      },
      {
        path: 'preferences',
        name: 'Preferences',
        component: () => import('@/views/Settings/Preferences.vue')
      },
      {
        path: 'notifications',
        name: 'Notifications',
        component: () => import('@/views/Settings/Notification.vue')
      },
      {
        path: 'user-management',
        name: 'UserManagement',
        component: () => import('@/views/Settings/UserManagement.vue'),
        meta: { roles: ['admin'] }
      },
      {
        path: 'data-sources',
        name: 'DataSources',
        component: () => import('@/views/Settings/DataSources.vue')
      },
      {
        path: 'permissions',
        name: 'Permissions',
        component: () => import('@/views/Settings/Permissions.vue'),
        meta: { roles: ['admin'] }
      }
    ]
  },

  // Error pages
  {
    path: '/403',
    name: 'Forbidden',
    component: () => import('@/views/Forbidden.vue')
  },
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

// Navigation Guards
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  const userStore = useUserStore()

  // Check authentication on mount
  authStore.checkAuth()

  // Guest routes (redirect authenticated users to home)
  if (to.meta.requiresGuest && authStore.isAuthenticated) {
    return next('/')
  }

  // Protected routes
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next('/signin')
  }

  // Role-based access
  if (to.meta.roles && authStore.isAuthenticated) {
    if (!userStore.permissions.length) {
      await userStore.fetchUserRole()
    }
    if (!to.meta.roles.includes(userStore.userRole)) {
      return next('/403')
    }
  }

  next()
})

export default router
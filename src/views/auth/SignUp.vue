<template>
  <div
    class="flex items-center justify-between p-[50px] relative min-h-screen"
    :style="{
      backgroundImage: 'linear-gradient(235.64deg, rgb(167,179,255) 0%, rgb(255,255,255) 32.545%, rgb(255,255,255) 70.15%, rgb(198,237,255) 98.849%)',
    }"
  >
    <!-- Left Panel -->
    <div class="hidden lg:flex flex-col justify-between w-1/2 pr-20 h-screen">
      <!-- Logo Section (Top) -->
      <div class="flex flex-col gap-2">
        <div class="flex items-center gap-3">
          <img
            src="@/assets/images/logo.png"
            alt="Horizon Logo"
            class="w-50 h-50 object-contain"
          />
        </div>
      </div>

      <!-- Main Content Section (Middle) -->
      <div class="flex flex-col gap-6">
        <div class="space-y-4">
          <h1 class="text-5xl font-bold text-gray-900 leading-tight">
            Fast, Efficient and Productive
          </h1>
          <p class="text-lg font-medium text-gray-600 max-w-md">
            Lorem ipsum dolor sit amet, consectuetur adipisicig elit, sed
          </p>
        </div>
      </div>

      <!-- Footer Section (Bottom) -->
      <div class="flex items-center gap-8">
        <!-- Language Dropdown -->
        <div class="relative">
          <button
            @click="showLanguageMenu = !showLanguageMenu"
            class="flex items-center gap-2 cursor-pointer hover:opacity-75 transition"
          >
            <span class="text-base font-medium text-gray-900">
              {{ selectedLanguage.name }}
            </span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              class="text-gray-600 transition-transform"
              :style="{ transform: showLanguageMenu ? 'rotate(180deg)' : 'rotate(0)' }"
            >
              <path
                d="M4 6L8 10L12 6"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </button>

          <!-- Language Dropdown Menu with Scroll -->
          <transition
            enter-active-class="transition ease-out duration-100"
            enter-from-class="transform opacity-0 scale-95"
            enter-to-class="transform opacity-100 scale-100"
            leave-active-class="transition ease-in duration-75"
            leave-from-class="transform opacity-100 scale-100"
            leave-to-class="transform opacity-0 scale-95"
          >
            <div
              v-if="showLanguageMenu"
              class="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden"
            >
              <!-- Scrollable Container -->
              <div class="max-h-24 overflow-y-auto">
                <button
                  v-for="lang in languages"
                  :key="lang.code"
                  @click="selectLanguage(lang)"
                  :class="[
                    'w-full text-left px-4 py-3 text-sm font-medium transition border-l-4',
                    selectedLanguage.code === lang.code
                      ? 'bg-blue-50 text-blue-600 border-blue-600'
                      : 'text-gray-900 hover:bg-gray-50 border-transparent'
                  ]"
                >
                  <div class="flex items-center gap-2">
                    <span class="text-lg">{{ lang.flag }}</span>
                    <span>{{ lang.name }}</span>
                  </div>
                </button>
              </div>
            </div>
          </transition>
        </div>

        <!-- Links -->
        <a href="#" class="text-base font-medium text-blue-600 hover:text-blue-700 transition">
          Terms
        </a>
        <a href="#" class="text-base font-medium text-blue-600 hover:text-blue-700 transition">
          Plans
        </a>
        <a href="#" class="text-base font-medium text-blue-600 hover:text-blue-700 transition">
          Contact Us
        </a>
      </div>
    </div>

    <!-- Sign Up Card -->
    <div
      class="bg-white relative rounded-[13.38px] flex-shrink-0 ml-auto"
      style="width: 575px; min-height: 834px; box-shadow: 0px 4px 2px rgba(0,0,0,0.25)"
    >
      <form
        @submit.prevent="handleSubmit"
        class="flex flex-col gap-6 p-[25px] h-full justify-center"
        novalidate
      >
        <!-- Header -->
        <div class="flex flex-col gap-4">
          <h1
            class="text-4xl font-bold text-gray-900"
            style="line-height: 30px; margin: 0"
          >
            Sign up
          </h1>
          <p class="text-base font-medium text-gray-600" style="margin: 0">
            Your number one analytics hub
          </p>
        </div>

        <!-- Name + Email Row -->
        <div class="flex gap-6">
          <!-- Full Name -->
          <div class="flex flex-col gap-4 flex-1 min-w-0">
            <label class="text-base font-bold text-gray-600">
              Full Name
            </label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Jane Doe"
              :style="inputStyle('name')"
              @focus="focusInput"
              @blur="blurInput('name')"
              @input="clearError('name')"
            />
            <p v-if="errors.name" style="color: #ef4444; font-size: 13px; margin: -8px 0 0; font-weight: 500">
              {{ errors.name }}
            </p>
          </div>

          <!-- Email -->
          <div class="flex flex-col gap-4 flex-1 min-w-0">
            <label class="text-base font-bold text-gray-600">
              Email
            </label>
            <input
              v-model="form.email"
              type="email"
              placeholder="you@example.com"
              :style="inputStyle('email')"
              @focus="focusInput"
              @blur="blurInput('email')"
              @input="clearError('email')"
            />
            <p v-if="errors.email" style="color: #ef4444; font-size: 13px; margin: -8px 0 0; font-weight: 500">
              {{ errors.email }}
            </p>
          </div>
        </div>

        <!-- Password -->
        <div class="flex flex-col gap-4">
          <label class="text-base font-bold text-gray-600">
            Password
          </label>
          <input
            v-model="form.password"
            type="password"
            placeholder="Min. 8 characters"
            :style="inputStyle('password')"
            @focus="focusInput"
            @blur="blurInput('password')"
            @input="clearError('password')"
          />
          <p v-if="errors.password" style="color: #ef4444; font-size: 13px; margin: -8px 0 0; font-weight: 500">
            {{ errors.password }}
          </p>
        </div>

        <!-- Confirm Password -->
        <div class="flex flex-col gap-4">
          <label class="text-base font-bold text-gray-600">
            Confirm Password
          </label>
          <input
            v-model="form.confirmPassword"
            type="password"
            placeholder="Re-enter password"
            :style="inputStyle('confirm')"
            @focus="focusInput"
            @blur="blurInput('confirm')"
            @input="clearError('confirm')"
          />
          <p v-if="errors.confirm" style="color: #ef4444; font-size: 13px; margin: -8px 0 0; font-weight: 500">
            {{ errors.confirm }}
          </p>
        </div>

        <!-- Terms Checkbox -->
        <div class="flex flex-col gap-1">
          <label class="flex items-center gap-4 cursor-pointer select-none">
            <div
              @click="toggleTerms"
              :style="{
                width: '22px',
                height: '22px',
                border: `1px solid ${errors.terms ? '#ef4444' : form.accepted ? '#1222c7' : '#bebebe'}`,
                borderRadius: '3px',
                background: form.accepted ? '#1222c7' : 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
                transition: 'all 0.15s',
              }"
            >
              <svg
                v-if="form.accepted"
                width="13"
                height="10"
                viewBox="0 0 13 10"
                fill="none"
              >
                <path
                  d="M1 5L5 9L12 1"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <span class="text-base font-bold text-gray-600">
              I accept the terms
            </span>
          </label>
          <p
            v-if="errors.terms"
            style="color: #ef4444; font-size: 13px; margin-left: 38px; font-weight: 500"
          >
            {{ errors.terms }}
          </p>
        </div>

        <!-- Divider -->
        <div class="flex items-center gap-4">
          <div style="flex: 1; height: 1px; background: #bebebe" />
          <span class="text-base font-bold text-gray-600">
            Or with
          </span>
          <div style="flex: 1; height: 1px; background: #bebebe" />
        </div>

        <!-- SSO Buttons -->
               <!-- SSO Buttons -->
        <div class="flex gap-4">
          <!-- Google -->
          <button
            type="button"
            @click="handleSSO('google')"
            class="flex items-center justify-center gap-2 flex-1 transition-colors hover:bg-gray-50"
            style="height: 52px; border: 1px solid #bebebe; border-radius: 9.375px; cursor: pointer; background: white; font-weight: 700; font-size: 16px; color: #707070"
          >
            <img 
              src="@/assets/images/google.png" 
              alt="Google Icon" 
              class="w-[18px] height-[18px] object-contain"
            />
            Google
          </button>

          <!-- Apple (or alternative SSO provider) -->
          <button
            type="button"
            @click="handleSSO('apple')"
            class="flex items-center justify-center gap-2 flex-1 transition-colors hover:bg-gray-50"
            style="height: 52px; border: 1px solid #bebebe; border-radius: 9.375px; cursor: pointer; background: white; font-weight: 700; font-size: 16px; color: #707070"
          >
            <img 
              src="@/assets/images/apple.png" 
              alt="Apple Icon" 
              class="w-[18px] height-[18px] object-contain"
            />
            Apple
          </button>
        </div>


        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="loading"
          class="transition-opacity hover:opacity-90 disabled:opacity-50"
          :style="{
            width: '100%',
            height: '52px',
            background: loading ? '#5566d4' : '#1222c7',
            borderRadius: '9.375px',
            border: 'none',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: 600,
            fontSize: '13.125px',
            color: 'white',
            boxShadow: '0px 4px 3px rgba(129,140,248,0.2)',
          }"
        >
          {{ loading ? 'Creating account…' : 'Sign up' }}
        </button>

        <!-- Sign In Link -->
        <div class="flex items-center justify-center gap-3">
          <span class="text-base font-bold text-gray-600">
            Already have an account?
          </span>
          <button
            type="button"
            @click="goToSignIn"
            style="background: none; border: none; cursor: pointer; padding: 0; font-weight: 700; font-size: 16px; color: #1222c7"
          >
            Sign in
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Router and Store
const router = useRouter()
const authStore = useAuthStore()

// Language State
const showLanguageMenu = ref(false)

const languages = ref([
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
])

const selectedLanguage = ref(languages.value[0])

// Form State
const form = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  accepted: false,
})

const errors = ref({})
const loading = ref(false)

// Lifecycle - Load saved language on mount
onMounted(() => {
  const savedLanguage = localStorage.getItem('selectedLanguage')
  if (savedLanguage) {
    const found = languages.value.find(lang => lang.code === savedLanguage)
    if (found) {
      selectedLanguage.value = found
    }
  }
})

// Input styling function
const inputStyle = (field) => {
  const hasError = !!errors.value[field]
  return {
    width: '100%',
    height: '52px',
    border: `1px solid ${hasError ? '#ef4444' : '#bebebe'}`,
    borderRadius: '9.375px',
    padding: '0 16px',
    fontWeight: 500,
    fontSize: '15px',
    color: '#040404',
    outline: 'none',
    transition: 'border-color 0.15s',
    boxSizing: 'border-box',
  }
}

// Language Handler
const selectLanguage = (lang) => {
  selectedLanguage.value = lang
  showLanguageMenu.value = false

  // Store language preference
  localStorage.setItem('selectedLanguage', lang.code)

  // Here you can add i18n logic to change the app language
  console.log('Language changed to:', lang.name)
}

// Validation
const validate = () => {
  const e = {}

  if (!form.value.name.trim()) {
    e.name = 'Full name is required'
  }

  if (!form.value.email) {
    e.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    e.email = 'Invalid email'
  }

  if (!form.value.password) {
    e.password = 'Password is required'
  } else if (form.value.password.length < 8) {
    e.password = 'At least 8 characters'
  }

  if (!form.value.confirmPassword) {
    e.confirm = 'Please confirm your password'
  } else if (form.value.confirmPassword !== form.value.password) {
    e.confirm = 'Passwords do not match'
  }

  if (!form.value.accepted) {
    e.terms = 'You must accept the terms'
  }

  return e
}

// Event Handlers
const focusInput = (event) => {
  event.target.style.borderColor = '#1222c7'
}

const blurInput = (field) => (event) => {
  event.target.style.borderColor = errors.value[field] ? '#ef4444' : '#bebebe'
}

const clearError = (field) => {
  delete errors.value[field]
}

const toggleTerms = () => {
  form.value.accepted = !form.value.accepted
  clearError('terms')
}

const handleSubmit = async (e) => {
  e.preventDefault()

  const validationErrors = validate()

  if (Object.keys(validationErrors).length) {
    errors.value = validationErrors
    return
  }

  loading.value = true

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 900))

    // Call auth store signup
    const success = await authStore.signup(
      form.value.email,
      form.value.password,
      form.value.name
    )

    if (success) {
      router.push('/')
    } else {
      errors.value.form = authStore.error || 'Signup failed'
    }
  } catch (error) {
    errors.value.form = 'An error occurred. Please try again.'
  } finally {
    loading.value = false
  }
}

const handleSSO = (provider) => {
  router.push(`/sso?provider=${provider}`)
}

const goToSignIn = () => {
  router.push('/signin')
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

input::placeholder {
  color: #999;
  font-family: 'Plus Jakarta Sans', sans-serif;
}

button {
  font-family: 'Plus Jakarta Sans', sans-serif;
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #999;
}
</style>
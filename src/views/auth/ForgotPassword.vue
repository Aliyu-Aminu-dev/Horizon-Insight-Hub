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
              <div class="max-h-64 overflow-y-auto">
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

    <!-- Forgot Password Card -->
    <div
      class="bg-white relative rounded-[13.38px] flex-shrink-0 ml-auto"
      style="width: 575px; min-height: 834px; box-shadow: 0px 4px 2px rgba(0,0,0,0.25)"
    >
      <div class="flex flex-col gap-8 p-[25px] h-full justify-center">
        <!-- Request Step -->
        <template v-if="step === 'request'">
          <!-- Back Button -->
          <button
            type="button"
            @click="goToSignIn"
            class="flex items-center gap-2 self-start transition-opacity hover:opacity-70"
            style="background: none; border: none; cursor: pointer; padding: 0; font-weight: 600; font-size: 15px; color: #707070; font-family: 'Plus Jakarta Sans', sans-serif"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="#707070"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Back to Sign in
          </button>

          <!-- Lock Icon -->
          <div
            style="width: 72px; height: 72px; background: #eef0fd; border-radius: 50%; display: flex; align-items: center; justify-content: center"
          >
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path
                d="M10 16V12C10 7.58172 13.5817 4 18 4C22.4183 4 26 7.58172 26 12V16"
                stroke="#1222c7"
                stroke-width="2"
                stroke-linecap="round"
              />
              <rect
                x="6"
                y="16"
                width="24"
                height="16"
                rx="3"
                fill="#1222c7"
                fill-opacity="0.1"
                stroke="#1222c7"
                stroke-width="2"
              />
              <circle cx="18" cy="24" r="2" fill="#1222c7" />
            </svg>
          </div>

          <!-- Header -->
          <div class="flex flex-col gap-4">
            <h1
              class="text-4xl font-bold text-gray-900"
              style="line-height: 30px; margin: 0"
            >
              Forgot Password?
            </h1>
            <p
              class="text-base font-medium text-gray-600"
              style="margin: 0; line-height: 1.6"
            >
              No worries! Enter your email and we'll send you a reset link.
            </p>
          </div>

          <!-- Form -->
          <form @submit.prevent="handleSubmit" novalidate class="flex flex-col gap-6">
            <div class="flex flex-col gap-4">
              <label class="text-base font-bold text-gray-600">
                Email
              </label>
              <input
                v-model="email"
                type="email"
                placeholder="you@example.com"
                :style="inputStyle"
                @focus="focusInput"
                @blur="blurInput"
                @input="clearError"
              />
              <p
                v-if="error"
                style="color: #ef4444; font-size: 13px; margin: -8px 0 0; font-weight: 500"
              >
                {{ error }}
              </p>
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
              {{ loading ? 'Sending…' : 'Send Reset Link' }}
            </button>
          </form>

          <!-- Sign In Link -->
          <div class="flex items-center justify-center gap-3">
            <span class="text-base font-bold text-gray-600">
              Remembered your password?
            </span>
            <button
              type="button"
              @click="goToSignIn"
              style="background: none; border: none; cursor: pointer; padding: 0; font-weight: 700; font-size: 16px; color: #1222c7; font-family: 'Plus Jakarta Sans', sans-serif"
            >
              Sign in
            </button>
          </div>
        </template>

        <!-- Success Step -->
        <template v-else-if="step === 'sent'">
          <!-- Success Icon -->
          <div
            style="width: 72px; height: 72px; background: #eef9f1; border-radius: 50%; display: flex; align-items: center; justify-content: center"
          >
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="14" fill="#22c55e" fill-opacity="0.15" stroke="#22c55e" stroke-width="2" />
              <path
                d="M11 18L16 23L25 13"
                stroke="#22c55e"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>

          <!-- Header -->
          <div class="flex flex-col gap-4">
            <h1
              class="text-4xl font-bold text-gray-900"
              style="line-height: 30px; margin: 0"
            >
              Check your email
            </h1>
            <p
              class="text-base font-medium text-gray-600"
              style="margin: 0; line-height: 1.6"
            >
              We sent a password reset link to<br />
              <strong style="color: #080c18">{{ email }}</strong>
            </p>
          </div>

          <!-- Resend Link -->
          <p class="text-sm font-medium text-gray-600" style="margin: 0">
            Didn't receive the email?
            <button
              type="button"
              @click="step = 'request'"
              style="background: none; border: none; cursor: pointer; padding: 0; font-weight: 700; color: #1222c7; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15px"
            >
              Click to resend
            </button>
          </p>

          <!-- Back Button -->
          <button
            type="button"
            @click="goToSignIn"
            class="flex items-center justify-center gap-2 transition-opacity hover:opacity-70 self-start"
            style="background: none; border: none; cursor: pointer; padding: 0; font-weight: 600; font-size: 15px; color: #707070; font-family: 'Plus Jakarta Sans', sans-serif"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="#707070"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Back to Sign in
          </button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

// Router
const router = useRouter()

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
const email = ref('')
const error = ref('')
const loading = ref(false)
const step = ref('request') // 'request' or 'sent'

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
const inputStyle = {
  width: '100%',
  height: '52px',
  border: `1px solid ${error.value ? '#ef4444' : '#bebebe'}`,
  borderRadius: '9.375px',
  padding: '0 16px',
  fontWeight: 500,
  fontSize: '15px',
  color: '#040404',
  outline: 'none',
  transition: 'border-color 0.15s',
  boxSizing: 'border-box',
  fontFamily: "'Plus Jakarta Sans', sans-serif",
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
const validateEmail = () => {
  if (!email.value) {
    error.value = 'Email is required'
    return false
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    error.value = 'Invalid email address'
    return false
  }
  return true
}

// Event Handlers
const focusInput = (event) => {
  event.target.style.borderColor = '#1222c7'
}

const blurInput = (event) => {
  event.target.style.borderColor = error.value ? '#ef4444' : '#bebebe'
}

const clearError = () => {
  error.value = ''
}

const handleSubmit = async (e) => {
  e.preventDefault()

  if (!validateEmail()) {
    return
  }

  loading.value = true
  error.value = ''

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 900))

    // Move to sent step
    step.value = 'sent'
  } catch (err) {
    error.value = 'An error occurred. Please try again.'
  } finally {
    loading.value = false
  }
}

const goToSignIn = () => {
  router.push('/signin')
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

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
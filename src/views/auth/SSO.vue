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

    <!-- SSO Card -->
    <div
      class="bg-white relative rounded-[13.38px] flex-shrink-0 ml-auto"
      style="width: 575px; min-height: 834px; box-shadow: 0px 4px 2px rgba(0,0,0,0.25)"
    >
      <div class="flex flex-col gap-8 p-[25px] h-full justify-center items-center text-center">
        <!-- Provider Logo -->
        <div
          :style="{
            width: '96px',
            height: '96px',
            background: isGoogle ? '#f0f4ff' : '#f5f5f5',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }"
        >
          <!-- Google Logo -->
          <svg v-if="isGoogle" width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M47.04 24.545C47.04 22.818 46.887 21.207 46.604 19.636H24V28.92H36.916C36.36 31.92 34.669 34.462 32.127 36.163V42.185H39.884C44.441 38.007 47.04 31.854 47.04 24.545Z" fill="#4285F4" />
            <path d="M24 48C30.48 48 35.913 45.851 39.884 42.185L32.127 36.163C30.112 37.603 27.496 38.454 24 38.454C17.749 38.454 12.459 34.232 10.571 28.56H2.552V34.778C6.502 42.621 14.619 48 24 48Z" fill="#34A853" />
            <path d="M10.571 28.56C10.091 27.12 9.818 25.583 9.818 24C9.818 22.417 10.091 20.88 10.571 19.44V13.222H2.552C0.927 16.437 0 20.113 0 24C0 27.887 0.927 31.563 2.552 34.778L10.571 28.56Z" fill="#FBBC05" />
            <path d="M24 9.545C27.818 9.545 31.236 10.89 33.917 13.09L40.058 6.25C35.902 2.378 30.469 0 24 0C14.619 0 6.502 5.379 2.552 13.222L10.571 19.44C12.459 13.768 17.749 9.545 24 9.545Z" fill="#EA4335" />
          </svg>

          <!-- Apple Logo -->
          <svg v-else width="42" height="48" viewBox="0 0 42 48" fill="none">
            <path d="M35.076 25.367C35.028 21.432 36.886 18.467 40.653 16.28C38.579 13.396 35.438 11.809 31.552 11.504C27.855 11.204 23.796 13.717 22.276 13.717C20.661 13.717 17.003 11.607 14.153 11.607C8.277 11.699 2.078 16.374 2.078 25.88C2.078 28.689 2.599 31.591 3.643 34.579C5.045 38.514 10.163 47.826 15.497 47.68C18.192 47.619 20.082 45.83 23.579 45.83C26.97 45.83 28.709 47.68 31.719 47.68C37.102 47.606 41.718 39.16 43.059 35.214C35.924 31.92 35.076 25.566 35.076 25.367ZM29.278 7.77C32.135 4.298 31.87 1.136 31.783 0C29.278 0.15 26.371 1.76 24.742 3.734C22.961 5.861 21.911 8.486 22.149 11.445C24.868 11.659 27.34 10.222 29.278 7.77Z" fill="black" />
          </svg>
        </div>

        <!-- Header -->
        <div class="flex flex-col gap-4">
          <h1
            class="text-3xl font-bold text-gray-900"
            style="line-height: 1.2; margin: 0"
          >
            Continue with {{ isGoogle ? 'Google' : 'Apple' }}
          </h1>
          <p
            class="text-base font-medium text-gray-600"
            style="margin: 0; line-height: 1.6; max-width: 400px"
          >
            You'll be securely redirected to {{ isGoogle ? 'Google' : 'Apple' }} to sign in. No password needed on our side.
          </p>
        </div>

        <!-- Buttons -->
        <div class="flex flex-col gap-3 w-full">
          <!-- Google Account Selection (Google only) -->
          <div
            v-if="isGoogle"
            class="border border-gray-200 rounded-lg p-4 flex items-center gap-4 hover:bg-gray-50 transition cursor-pointer"
            @click="handleSuccess"
          >
            <div
              class="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center flex-shrink-0"
            >
              <span class="font-bold text-base text-blue-700">J</span>
            </div>
            <div class="text-left">
              <p class="text-sm font-semibold text-gray-900" style="margin: 0">
                Jane Doe
              </p>
              <p class="text-xs font-medium text-gray-600" style="margin: 0">
                janedoe@gmail.com
              </p>
            </div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              class="ml-auto"
            >
              <path
                d="M7.5 5L12.5 10L7.5 15"
                stroke="#bebebe"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>

          <!-- Continue Button -->
          <button
            type="button"
            @click="handleSuccess"
            class="transition-opacity hover:opacity-90 w-full h-13 rounded-lg border-none text-white font-semibold flex items-center justify-center gap-2"
            style="background: #1222c7; height: 52px; border-radius: 9.375px; box-shadow: 0px 4px 3px rgba(129,140,248,0.2); font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15px"
          >
            <!-- Google Logo in Button -->
            <svg v-if="isGoogle" width="20" height="20" viewBox="0 0 48 48" fill="none">
              <path d="M47.04 24.545C47.04 22.818 46.887 21.207 46.604 19.636H24V28.92H36.916C36.36 31.92 34.669 34.462 32.127 36.163V42.185H39.884C44.441 38.007 47.04 31.854 47.04 24.545Z" fill="#4285F4" />
              <path d="M24 48C30.48 48 35.913 45.851 39.884 42.185L32.127 36.163C30.112 37.603 27.496 38.454 24 38.454C17.749 38.454 12.459 34.232 10.571 28.56H2.552V34.778C6.502 42.621 14.619 48 24 48Z" fill="#34A853" />
              <path d="M10.571 28.56C10.091 27.12 9.818 25.583 9.818 24C9.818 22.417 10.091 20.88 10.571 19.44V13.222H2.552C0.927 16.437 0 20.113 0 24C0 27.887 0.927 31.563 2.552 34.778L10.571 28.56Z" fill="#FBBC05" />
              <path d="M24 9.545C27.818 9.545 31.236 10.89 33.917 13.09L40.058 6.25C35.902 2.378 30.469 0 24 0C14.619 0 6.502 5.379 2.552 13.222L10.571 19.44C12.459 13.768 17.749 9.545 24 9.545Z" fill="#EA4335" />
            </svg>
            <span>Continue as {{ isGoogle ? 'Jane' : 'a different account' }}</span>
          </button>

          <!-- Use Different Method Button -->
          <button
            type="button"
            @click="goBack"
            class="w-full h-13 rounded-lg border border-gray-400 hover:bg-gray-50 transition font-semibold text-gray-700"
            style="height: 52px; border-radius: 9.375px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15px"
          >
            Use a different method
          </button>
        </div>

        <!-- Disclaimer -->
        <p
          class="text-xs font-medium text-gray-400"
          style="line-height: 1.5; max-width: 380px; margin: 0"
        >
          By continuing, you agree to Horizon's Terms of Service and Privacy Policy. Your
          {{ isGoogle ? 'Google' : 'Apple' }} account information will only be used for authentication.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

// Router and Route
const router = useRouter()
const route = useRoute()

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

// SSO Provider
const provider = computed(() => route.query.provider || 'google')
const isGoogle = computed(() => provider.value === 'google')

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

// Language Handler
const selectLanguage = (lang) => {
  selectedLanguage.value = lang
  showLanguageMenu.value = false

  // Store language preference
  localStorage.setItem('selectedLanguage', lang.code)

  // Here you can add i18n logic to change the app language
  console.log('Language changed to:', lang.name)
}

// Event Handlers
const handleSuccess = async () => {
  // Simulate SSO authentication
  console.log(`${isGoogle.value ? 'Google' : 'Apple'} SSO successful`)

  // Store authentication token (mock)
  localStorage.setItem('authToken', 'mock-sso-token-' + Date.now())

  // Redirect to home
  await router.push('/')
}

const goBack = () => {
  router.back()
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
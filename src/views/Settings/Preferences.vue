<template>
  <div style="background: white; border-radius: 12px; border: 1px solid #f3f4f6; padding: 28px">
    <h2 style="font-weight: 600; font-size: 17px; color: #080c18; margin: 0 0 24px">User Preferences</h2>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px 32px">
      <!-- Default Dashboard -->
      <div style="display: flex; flex-direction: column; gap: 8px">
        <label style="font-weight: 600; font-size: 12px; color: #707070; text-transform: uppercase; letter-spacing: 0.05em">
          Default Dashboard
        </label>
        <select v-model="preferences.dashboard" :style="selectStyle">
          <option v-for="opt in dashboardOptions" :key="opt">{{ opt }}</option>
        </select>
      </div>

      <!-- Theme -->
      <div style="display: flex; flex-direction: column; gap: 8px">
        <label style="font-weight: 600; font-size: 12px; color: #707070; text-transform: uppercase; letter-spacing: 0.05em">
          Theme
        </label>
        <div style="display: flex; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; height: 44px">
          <button
            v-for="theme in themes"
            :key="theme"
            @click="preferences.theme = theme"
            :class="['theme-btn', { active: preferences.theme === theme }]"
          >
            {{ theme }}
          </button>
        </div>
      </div>

      <!-- Timezone -->
      <div style="display: flex; flex-direction: column; gap: 8px">
        <label style="font-weight: 600; font-size: 12px; color: #707070; text-transform: uppercase; letter-spacing: 0.05em">
          Timezone
        </label>
        <select v-model="preferences.timezone" :style="selectStyle">
          <option v-for="opt in timezoneOptions" :key="opt">{{ opt }}</option>
        </select>
      </div>

      <!-- Language -->
      <div style="display: flex; flex-direction: column; gap: 8px">
        <label style="font-weight: 600; font-size: 12px; color: #707070; text-transform: uppercase; letter-spacing: 0.05em">
          Language
        </label>
        <select v-model="preferences.language" :style="selectStyle">
          <option v-for="opt in languageOptions" :key="opt">{{ opt }}</option>
        </select>
      </div>

      <!-- Date Format -->
      <div style="display: flex; flex-direction: column; gap: 8px">
        <label style="font-weight: 600; font-size: 12px; color: #707070; text-transform: uppercase; letter-spacing: 0.05em">
          Date Format
        </label>
        <select v-model="preferences.dateFormat" :style="selectStyle">
          <option v-for="opt in dateFormatOptions" :key="opt">{{ opt }}</option>
        </select>
      </div>

      <!-- Number Format -->
      <div style="display: flex; flex-direction: column; gap: 8px">
        <label style="font-weight: 600; font-size: 12px; color: #707070; text-transform: uppercase; letter-spacing: 0.05em">
          Number Format
        </label>
        <select v-model="preferences.numberFormat" :style="selectStyle">
          <option v-for="opt in numberFormatOptions" :key="opt">{{ opt }}</option>
        </select>
      </div>
    </div>

    <div style="display: flex; justify-content: flex-end; margin-top: 32px">
      <button @click="handleSave" :class="['save-btn', { saved }]">
        {{ saved ? 'Saved!' : 'Save Preferences' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const dashboardOptions = ['Home', 'Analytics', 'Manager', 'Admin']
const themes = ['Light', 'Dark', 'Auto']
const timezoneOptions = ['UTC', 'Africa/Lagos', 'America/New_York', 'Europe/London', 'Asia/Tokyo']
const languageOptions = ['English', 'French', 'Spanish', 'German', 'Portuguese']
const dateFormatOptions = ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD']
const numberFormatOptions = ['1,234.56', '1.234,56', '1 234,56']

const preferences = reactive({
  dashboard: 'Home',
  theme: 'Dark',
  timezone: 'Africa/Lagos',
  language: 'English',
  dateFormat: 'DD/MM/YYYY',
  numberFormat: '1,234.56',
})

const saved = ref(false)

const handleSave = () => {
  saved.value = true
  setTimeout(() => {
    saved.value = false
  }, 2000)
}

const selectStyle = {
  width: '100%',
  height: '44px',
  border: '1px solid #e5e7eb',
  borderRadius: '8px',
  padding: '0 12px',
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontWeight: 500,
  fontSize: '14px',
  color: '#080c18',
  background: 'white',
  outline: 'none',
  cursor: 'pointer',
  appearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23707070' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 12px center',
  paddingRight: '36px',
}
</script>

<style scoped>
.theme-btn {
  flex: 1;
  border: none;
  background: white;
  color: #707070;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.15s;
  border-right: 1px solid #e5e7eb;
}

.theme-btn:last-child {
  border-right: none;
}

.theme-btn.active {
  background: #1222c7;
  color: white;
}

.save-btn {
  height: 40px;
  padding: 0 24px;
  background: #1222c7;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 600;
  font-size: 14px;
  color: white;
  transition: background 0.2s;
}

.save-btn.saved {
  background: #22c55e;
}

.save-btn:hover {
  opacity: 0.9;
}
</style>
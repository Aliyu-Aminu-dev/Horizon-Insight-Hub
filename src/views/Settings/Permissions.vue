<template>
  <div style="background: white; border-radius: 12px; border: 1px solid #f3f4f6; padding: 28px">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px">
      <h2 style="font-weight: 600; font-size: 17px; color: #080c18; margin: 0">Permissions Matrix</h2>
      <button @click="handleSave" :class="['save-btn', { saved }]">
        {{ saved ? 'Saved!' : 'Save Changes' }}
      </button>
    </div>

    <div style="overflow-x: auto">
      <table style="width: 100%; border-collapse: collapse">
        <thead>
          <tr>
            <th style="font-weight: 600; font-size: 11px; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.05em; text-align: left; padding: 0 0 16px; width: 40%">
              PERMISSION
            </th>
            <th v-for="role in roles" :key="role" style="text-align: center; padding: 0 0 16px; width: 15%">
              <span :style="{ fontWeight: 600, fontSize: '12px', color: rolePillColors[role].text, background: rolePillColors[role].bg, padding: '4px 14px', borderRadius: '20px', display: 'inline-block' }">
                {{ role }}
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, ri) in permissionRows" :key="row.label" style="border-top: 1px solid #f3f4f6">
            <td style="font-weight: 400; font-size: 13px; color: #374151; padding: 14px 0">
              {{ row.label }}
            </td>
            <td v-for="(_, ci) in roles" :key="ci" style="text-align: center; padding: 14px 0">
              <button @click="toggle(ri, ci)" :disabled="ci === 0" style="background: none; border: none; cursor: ci === 0 ? 'default' : 'pointer'; padding: 0; display: inline-flex">
                <CheckIcon :checked="matrix[ri][ci]" />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CheckIcon from '@/components/icons/CheckIcon.vue'

const roles = ['Admin', 'Manager', 'Analyst', 'Viewer']

const rolePillColors = {
  Admin: { bg: '#fae8ff', text: '#9333ea' },
  Manager: { bg: '#dbeafe', text: '#1d4ed8' },
  Analyst: { bg: '#dcfce7', text: '#15803d' },
  Viewer: { bg: '#fef9c3', text: '#854d0e' },
}

const permissionRows = [
  { label: 'Dashboard: View', default: [true, true, true, true] },
  { label: 'Dashboard: Create', default: [true, true, true, false] },
  { label: 'Dashboard: Edit', default: [true, true, false, false] },
  { label: 'Dashboard: Delete', default: [true, false, false, false] },
  { label: 'Dashboard: Share', default: [true, true, true, false] },
  { label: 'Data: View', default: [true, true, true, true] },
  { label: 'Data: Export', default: [true, true, true, false] },
  { label: 'Data: Configure Alerts', default: [true, true, false, false] },
  { label: 'Admin: User Management', default: [true, false, false, false] },
  { label: 'Admin: Audit Logs', default: [true, false, false, false] },
  { label: 'Admin: System Config', default: [true, false, false, false] },
]

const matrix = ref(permissionRows.map(r => [...r.default]))
const saved = ref(false)

const toggle = (row, col) => {
  if (col === 0) return
  matrix.value[row][col] = !matrix.value[row][col]
}

const handleSave = () => {
  saved.value = true
  setTimeout(() => {
    saved.value = false
  }, 2000)
}
</script>

<style scoped>
.save-btn {
  height: 36px;
  padding: 0 20px;
  background: #1222c7;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 600;
  font-size: 13px;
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
<template>
  <div style="background: white; border-radius: 12px; border: 1px solid #f3f4f6; padding: 28px">
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px">
      <h2 style="font-weight: 600; font-size: 17px; color: #080c18; margin: 0">User Management</h2>
      <button @click="showInvite = !showInvite" class="invite-btn">
        <span style="font-size: 18px; line-height: 1">+</span> Invite User
      </button>
    </div>

    <!-- Invite Form -->
    <div v-if="showInvite" style="background: #f8f9ff; border: 1px solid #e0e4ff; border-radius: 10px; padding: 16px; margin-bottom: 20px; display: flex; gap: 12px; flex-wrap: wrap; align-items: flex-end">
      <div style="display: flex; flex-direction: column; gap: 4px; flex: 1 1 160px">
        <label style="font-weight: 600; font-size: 11px; color: #707070; text-transform: uppercase">Name</label>
        <input v-model="newName" :style="inputStyle" placeholder="Full name" />
      </div>
      <div style="display: flex; flex-direction: column; gap: 4px; flex: 1 1 200px">
        <label style="font-weight: 600; font-size: 11px; color: #707070; text-transform: uppercase">Email</label>
        <input v-model="newEmail" :style="inputStyle" placeholder="email@insighthub.io" />
      </div>
      <div style="display: flex; flex-direction: column; gap: 4px">
        <label style="font-weight: 600; font-size: 11px; color: #707070; text-transform: uppercase">Role</label>
        <select v-model="newRole" :style="{ ...inputStyle, paddingRight: '28px', cursor: 'pointer' }">
          <option>Analyst</option>
          <option>Manager</option>
          <option>Admin</option>
        </select>
      </div>
      <button @click="handleInvite" class="action-btn">Send Invite</button>
      <button @click="showInvite = false" class="cancel-btn">Cancel</button>
    </div>

    <!-- Users Table -->
    <div style="display: grid; grid-template-columns: 1fr 1fr 120px 110px 40px; gap: 0 8px">
      <!-- Headers -->
      <div v-for="header in ['NAME', 'EMAIL', 'ROLE', 'STATUS', '']" :key="header"
        style="font-weight: 600; font-size: 11px; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.05em; padding: 0 0 12px; border-bottom: 1px solid #f3f4f6">
        {{ header }}
      </div>

      <!-- Rows -->
      <template v-for="user in users" :key="user.id">
        <div style="font-weight: 600; font-size: 14px; color: #080c18; padding: 16px 0; border-bottom: 1px solid #f9fafb; display: flex; align-items: center">
          {{ user.name }}
        </div>
        <div style="font-weight: 400; font-size: 13px; color: #707070; padding: 16px 0; border-bottom: 1px solid #f9fafb; display: flex; align-items: center">
          {{ user.email }}
        </div>
        <div style="padding: 16px 0; border-bottom: 1px solid #f9fafb; display: flex; align-items: center">
          <span :style="{ ...rolePill, ...roleColors[user.role] }">{{ user.role }}</span>
        </div>
        <div style="padding: 16px 0; border-bottom: 1px solid #f9fafb; display: flex; align-items: center; gap: 6px">
          <div :style="{ width: '7px', height: '7px', borderRadius: '50%', background: user.status === 'Active' ? '#22c55e' : '#9ca3af', flexShrink: 0 }" />
          <span :style="{ fontWeight: 500, fontSize: '13px', color: user.status === 'Active' ? '#22c55e' : '#9ca3af' }">
            {{ user.status }}
          </span>
        </div>
        <div style="padding: 16px 0; border-bottom: 1px solid #f9fafb; display: flex; align-items: center; justify-content: center; position: relative">
          <button @click="openMenu = openMenu === user.id ? null : user.id" style="background: none; border: none; cursor: pointer; color: #9ca3af; padding: 4px; border-radius: 4px; font-size: 16px">
            ···
          </button>
          <div v-if="openMenu === user.id" class="menu-dropdown">
            <button @click="openMenu = null" class="menu-item">Edit</button>
            <button @click="handleRemove(user.id)" class="menu-item delete">Remove</button>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const users = ref([
  { id: 1, name: 'Sarah Chen', email: 's.chen@insighthub.io', role: 'Analyst', status: 'Active' },
  { id: 2, name: 'Marcus Rodriguez', email: 'm.rodriguez@insighthub.io', role: 'Manager', status: 'Active' },
  { id: 3, name: 'Aisha Patel', email: 'a.patel@insighthub.io', role: 'Analyst', status: 'Active' },
  { id: 4, name: 'Jake Thornton', email: 'j.thornton@insighthub.io', role: 'Admin', status: 'Inactive' },
  { id: 5, name: 'Emma Walsh', email: 'e.walsh@insighthub.io', role: 'Manager', status: 'Active' },
  { id: 6, name: 'Liam Booth', email: 'l.booth@insighthub.io', role: 'Admin', status: 'Active' },
])

const showInvite = ref(false)
const newName = ref('')
const newEmail = ref('')
const newRole = ref('Analyst')
const openMenu = ref(null)

const roleColors = {
  Analyst: { background: '#dcfce7', color: '#15803d' },
  Manager: { background: '#dbeafe', color: '#1d4ed8' },
  Admin: { background: '#fae8ff', color: '#9333ea' },
}

const handleInvite = () => {
  if (!newName.value.trim() || !newEmail.value.trim()) return
  users.value.push({
    id: Date.now(),
    name: newName.value,
    email: newEmail.value,
    role: newRole.value,
    status: 'Active',
  })
  newName.value = ''
  newEmail.value = ''
  newRole.value = 'Analyst'
  showInvite.value = false
}

const handleRemove = (id) => {
  users.value = users.value.filter(u => u.id !== id)
  openMenu.value = null
}

const inputStyle = {
  height: '36px',
  border: '1px solid #e5e7eb',
  borderRadius: '6px',
  padding: '0 10px',
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontWeight: 400,
  fontSize: '13px',
  color: '#080c18',
  outline: 'none',
}

const rolePill = {
  fontWeight: 500,
  fontSize: '12px',
  padding: '3px 12px',
  borderRadius: '20px',
}
</script>

<style scoped>
.invite-btn {
  height: 36px;
  padding: 0 16px;
  background: #1222c7;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 600;
  font-size: 13px;
  color: white;
  display: flex;
  align-items: center;
  gap: 6px;
}

.action-btn {
  height: 36px;
  padding: 0 16px;
  background: #1222c7;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 600;
  font-size: 13px;
  color: white;
}

.cancel-btn {
  height: 36px;
  padding: 0 12px;
  background: none;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 600;
  font-size: 13px;
  color: #707070;
}

.menu-dropdown {
  position: absolute;
  right: 0;
  top: 100%;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 10;
  min-width: 120px;
}

.menu-item {
  display: block;
  width: 100%;
  padding: 9px 14px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 500;
  font-size: 13px;
  color: #080c18;
  text-align: left;
  transition: background 0.2s;
}

.menu-item:hover {
  background: #f9fafb;
}

.menu-item.delete {
  color: #ef4444;
}

.menu-item.delete:hover {
  background: #fef2f2;
}
</style>
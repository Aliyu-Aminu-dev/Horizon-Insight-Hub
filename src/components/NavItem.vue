<template>
  <router-link
    :to="item.path"
    :class="cn(
      'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative',
      isActive
        ? 'bg-blue-50 text-blue-600 font-semibold'
        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
    )"
    :title="collapsed ? item.label : ''"
  >
    <!-- Icon -->
    <component
      :is="item.icon"
      :size="20"
      :class="cn(
        'flex-shrink-0 transition-colors',
        isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'
      )"
    />

    <!-- Label -->
    <span
      v-if="!collapsed"
      class="text-sm font-medium truncate"
    >
      {{ item.label }}
    </span>

    <!-- Active indicator (collapsed) -->
    <div
      v-if="collapsed && isActive"
      class="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-6 bg-blue-600 rounded-l"
    />
  </router-link>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { cn } from '@/utils/cn'

const props = defineProps({
  item: {
    type: Object,
    required: true,
    validator: (value) => value.label && value.path && value.icon,
  },
  collapsed: Boolean,
})

const route = useRoute()

const isActive = computed(() => {
  // Exact match for root
  if (props.item.path === '/') {
    return route.path === '/'
  }
  // Starts with for subpaths
  return route.path.startsWith(props.item.path)
})
</script>

<style scoped>
a {
  text-decoration: none;
}

a:focus {
  outline: none;
}
</style>
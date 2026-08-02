<template>
  <router-link
    :to="item.path"
    :class="cn(
      'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors group',
      isActive
        ? 'bg-primary-600 text-white'
        : 'text-gray-400 hover:text-white hover:bg-dark-bg'
    )"
  >
    <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
    <span v-if="!collapsed" class="text-sm font-medium truncate">
      {{ item.label }}
    </span>
  </router-link>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { cn } from '@/utils/cn'

const props = defineProps({
  item: Object,
  collapsed: Boolean
})

const route = useRoute()

const isActive = computed(() => {
  return route.path === props.item.path || route.path.startsWith(props.item.path + '/')
})
</script>
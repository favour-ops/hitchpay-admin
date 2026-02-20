<template>
  <span :class="['px-2.5 py-1 rounded-full text-xs font-bold', badgeClasses]">{{ status }}</span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ status: string }>()

const badgeClasses = computed(() => {
  const map: Record<string, string> = {
    'Active': 'bg-green-100 text-green-700',
    'Paid': 'bg-green-100 text-green-700',
    'Low': 'bg-green-100 text-green-700',
    'Pending': 'bg-yellow-100 text-yellow-700',
    'Medium': 'bg-yellow-100 text-yellow-700',
    'Overdue': 'bg-red-100 text-red-700',
    'Missed': 'bg-red-100 text-red-700',
    'High': 'bg-red-100 text-red-700',
  }
  return map[props.status] || 'bg-gray-100 text-gray-700'
})
</script>
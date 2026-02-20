<template>
  <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div class="flex justify-between items-start">
      <div>
        <p class="text-sm font-medium text-gray-500 mb-1">{{ title }}</p>
        <h3 class="text-2xl font-bold text-gray-900">{{ value }}</h3>
      </div>
      <div :class="['p-2 rounded-lg', iconBgClass]">
        <component :is="icon" class="w-6 h-6" :class="iconTextClass" />
      </div>
    </div>
    <div class="mt-4 flex items-center text-sm">
      <span :class="trend > 0 ? 'text-green-600' : 'text-red-600'" class="font-medium flex items-center">
        <svg v-if="trend > 0" class="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
        <svg v-else class="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" /></svg>
        {{ Math.abs(trend) }}%
      </span>
      <span class="text-gray-400 ml-2">vs last month</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  title: string
  value: string | number
  trend: number
  icon: Component
  iconBgClass?: string
  iconTextClass?: string
}>()
</script>
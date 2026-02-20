<template>
  <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col justify-between hover:shadow-md transition">
    <div class="flex justify-between items-start mb-4">
      <div :class="`p-2.5 rounded-lg ${iconBgClass} ${iconTextClass} dark:bg-opacity-20`">
        <component :is="icon" class="w-6 h-6" />
      </div>
      <span :class="`px-2.5 py-1 text-xs font-bold rounded-full ${isPositive ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400'}`">
        <span v-if="isPositive">↑</span><span v-else>↓</span> {{ trend }}
      </span>
    </div>
    <div>
      <p class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{{ title }}</p>
      <h3 class="text-2xl font-bold text-gray-900 dark:text-white">{{ value }}</h3>
      <p class="text-xs text-gray-400 dark:text-gray-500 mt-2">{{ subtext }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  title: string, value: string, subtext: string, trend: string, 
  isPositive: boolean, icon: Component, iconBgClass: string, iconTextClass: string
}>()
</script>
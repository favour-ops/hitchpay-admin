<template>
<div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col w-full overflow-hidden h-full transition-colors">
  
  <div v-if="$slots.header" class="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center bg-white dark:bg-slate-800">
     <slot name="header"></slot>
  </div>
  
  <div class="overflow-x-auto flex-1">
    <table class="w-full text-left border-collapse whitespace-nowrap">
      <thead class="bg-gray-50 dark:bg-slate-900/50 border-b border-gray-100 dark:border-slate-700 sticky top-0 z-10">
        <tr class="text-xs uppercase text-gray-500 dark:text-gray-400 font-bold tracking-wider">
          </tr>
      </thead>
      <tbody class="divide-y divide-gray-100 dark:divide-slate-700 bg-white dark:bg-slate-800">
        <tr v-for="(row, index) in data" :key="index" class="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors group">
          <td v-for="col in columns" :key="col.key" class="p-4 first:pl-6 text-sm text-gray-700 dark:text-gray-200">
            </td>
        </tr>
      </tbody>
    </table>
  </div>
  
  <div class="p-4 border-t border-gray-100 dark:border-slate-700 flex justify-between items-center bg-gray-50 dark:bg-slate-800">
    <span class="text-sm text-gray-500 dark:text-gray-400">Showing 1 to {{ data.length }} of 1,247 entries</span>
    <div class="flex space-x-1">
      <button class="px-3 py-1 border border-gray-200 dark:border-slate-600 rounded text-sm text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-700 transition-colors disabled:opacity-50">&laquo;</button>
      <button class="px-3 py-1 bg-brand-600 text-white rounded text-sm font-medium shadow-sm">1</button>
      <button class="px-3 py-1 border border-gray-200 dark:border-slate-600 rounded text-sm text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-700 transition-colors">2</button>
      <button class="px-3 py-1 border border-gray-200 dark:border-slate-600 rounded text-sm text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-700 transition-colors">&raquo;</button>
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
defineProps<{
  columns: Array<{ key: string, label: string }>
  data: Array<any>
}>()
</script>
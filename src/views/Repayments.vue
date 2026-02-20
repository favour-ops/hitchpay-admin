<template>
  <div class="space-y-6 pb-8 h-full">
    <div class="flex justify-between items-center bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 transition-colors duration-200">
      <div>
        <h2 class="text-xl font-bold text-gray-900 dark:text-white">Repayments Overview</h2>
        <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Track upcoming and missed installments.</p>
      </div>
      <button class="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-bold shadow-sm transition-colors">
        Process Manual Payment
      </button>
    </div>

    <div v-if="store.isLoading" class="p-10 text-center text-gray-500 dark:text-gray-400 text-sm">Loading schedules...</div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-red-100 dark:border-red-900/50 transition-colors duration-200">
        <div class="p-5 border-b border-red-100 dark:border-red-900/50 bg-red-50 dark:bg-red-900/20 rounded-t-xl"><h3 class="font-bold text-red-900 dark:text-red-400">Action Required: Missed</h3></div>
        <div class="p-4 space-y-3">
          <div v-if="!store.missed.length" class="text-gray-500 dark:text-gray-400 text-sm">No missed payments!</div>
          <div v-for="item in store.missed" :key="item.id" class="flex justify-between items-center p-3 border border-gray-100 dark:border-slate-700 rounded-lg">
            <div><p class="font-bold text-gray-900 dark:text-white">{{ item.customerName }}</p><p class="text-xs text-red-500 dark:text-red-400">Due: {{ item.dueDate }}</p></div>
            <p class="font-bold dark:text-white">${{ item.amount }}</p>
          </div>
        </div>
      </div>
      
      <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 transition-colors duration-200">
        <div class="p-5 border-b border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900/50 rounded-t-xl"><h3 class="font-bold text-gray-900 dark:text-white">Upcoming This Week</h3></div>
        <div class="p-4 space-y-3">
          <div v-for="item in store.upcoming" :key="item.id" class="flex justify-between items-center p-3 border border-gray-100 dark:border-slate-700 rounded-lg">
            <div><p class="font-bold text-gray-900 dark:text-white">{{ item.customerName }}</p><p class="text-xs text-gray-500 dark:text-gray-400">Due: {{ item.dueDate }}</p></div>
            <div class="text-right"><p class="font-bold dark:text-white">${{ item.amount }}</p><StatusBadge :status="item.status" class="mt-1" /></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRepaymentStore } from '../stores/repaymentStore'
import StatusBadge from '../components/common/StatusBadge.vue'

const store = useRepaymentStore()
onMounted(() => store.fetchRepayments())
</script>
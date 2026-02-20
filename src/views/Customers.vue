<template>
  <div class="h-full pb-8">
    <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 transition-colors duration-200">
      <div class="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
        <div>
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">Students (Customers)</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage enrollments and BNPL limits.</p>
        </div>
        <button class="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-bold shadow-sm">+ Add Student</button>
      </div>

      <div v-if="store.isLoading" class="p-10 text-center text-gray-500 dark:text-gray-400 text-sm">Loading students...</div>
      
      <div v-else class="overflow-x-auto">
        <table class="w-full text-left whitespace-nowrap">
          <thead class="bg-gray-50 dark:bg-slate-900/50 text-xs text-gray-500 dark:text-gray-400 uppercase font-bold border-b border-gray-100 dark:border-slate-700">
            <tr><th class="p-4 pl-6">Student</th><th class="p-4">Student ID</th><th class="p-4">Limit</th><th class="p-4">Outstanding</th><th class="p-4">Status</th><th class="p-4">Risk Level</th></tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-slate-700 text-sm text-gray-700 dark:text-gray-300">
            <tr v-for="c in store.customers" :key="c.id" class="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
              <td class="p-4 pl-6 flex items-center space-x-3">
                <div class="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 flex items-center justify-center font-bold text-xs">{{ c.name.charAt(0) }}</div>
                <div><p class="font-bold text-gray-900 dark:text-white">{{ c.name }}</p><p class="text-xs text-gray-500 dark:text-gray-400">{{ c.email }}</p></div>
              </td>
              <td class="p-4">{{ c.id }}</td>
              <td class="p-4 font-bold dark:text-white">${{ c.limit.toLocaleString() }}</td>
              <td class="p-4 font-bold dark:text-white">${{ c.balance.toLocaleString() }}</td>
              <td class="p-4"><StatusBadge :status="c.status" /></td>
              <td class="p-4"><StatusBadge :status="c.risk" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useCustomerStore } from '../stores/customerStore'
import StatusBadge from '../components/common/StatusBadge.vue'

const store = useCustomerStore()
onMounted(() => store.fetchCustomers())
</script>
<template>
  <div class="h-full pb-8">
    <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 transition-colors duration-200">
      <div class="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
        <div>
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">Recent BNPL Transactions</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Latest payment activities.</p>
        </div>
        <select v-model="store.filterStatus" class="px-4 py-2 border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg text-sm outline-none">
          <option value="All">All Status</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Overdue">Overdue</option>
        </select>
      </div>

      <div v-if="store.isLoading" class="p-10 text-center text-gray-500 dark:text-gray-400 text-sm">Loading transactions...</div>

      <div v-else class="overflow-x-auto">
        <table class="w-full text-left whitespace-nowrap">
          <thead class="bg-gray-50 dark:bg-slate-900/50 text-xs text-gray-500 dark:text-gray-400 uppercase font-bold border-b border-gray-100 dark:border-slate-700">
            <tr><th class="p-4 pl-6">ID</th><th class="p-4">Student</th><th class="p-4">Type</th><th class="p-4">Amount</th><th class="p-4">Status</th><th class="p-4">Date</th></tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-slate-700 text-sm text-gray-700 dark:text-gray-300">
            <tr v-for="t in store.filteredTransactions" :key="t.id" class="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
              <td class="p-4 pl-6 font-medium text-purple-600 dark:text-purple-400">{{ t.id }}</td>
              <td class="p-4 font-bold text-gray-900 dark:text-white">{{ t.customerName }}</td>
              <td class="p-4">{{ t.type }}</td>
              <td class="p-4 font-bold text-gray-900 dark:text-white">${{ t.amount.toLocaleString() }}</td>
              <td class="p-4"><StatusBadge :status="t.status" /></td>
              <td class="p-4">{{ t.date }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useTransactionStore } from '../stores/transactionStore'
import StatusBadge from '../components/common/StatusBadge.vue'

const store = useTransactionStore()
onMounted(() => store.fetchTransactions())
</script>
<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h3 class="text-base font-bold text-gray-900">BNPL Disbursement Trend</h3>
            <p class="text-xs text-gray-500">Last 12 months</p>
          </div>
          <select class="text-xs border-gray-200 rounded-md shadow-sm bg-gray-50 px-3 py-1.5 focus:outline-none"><option>Last 12 months</option></select>
        </div>
        <apexchart type="area" height="280" :options="disbursementOpts" :series="disbursementSeries"></apexchart>
      </div>

      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h3 class="text-base font-bold text-gray-900">Repayment Progress</h3>
            <p class="text-xs text-gray-500">Current month breakdown</p>
          </div>
          <button class="px-3 py-1.5 border border-gray-200 text-xs rounded-md shadow-sm flex items-center hover:bg-gray-50">
            Export
          </button>
        </div>
        <apexchart type="bar" height="280" :options="repaymentOpts" :series="repaymentSeries"></apexchart>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const disbursementOpts = ref({ chart: { toolbar: { show: false } }, colors: ['#8b5cf6'], dataLabels: { enabled: false }, stroke: { curve: 'smooth', width: 2 }, xaxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'] } })
const disbursementSeries = ref([{ name: 'Disbursed', data: [150000, 200000, 180000, 250000, 220000, 300000] }])

const repaymentOpts = ref({ chart: { stacked: true, toolbar: { show: false } }, colors: ['#10b981', '#f59e0b', '#ef4444'], plotOptions: { bar: { columnWidth: '50%' } }, xaxis: { categories: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'] } })
const repaymentSeries = ref([{ name: 'Paid', data: [80000, 90000, 85000, 95000] }, { name: 'Pending', data: [10000, 15000, 12000, 8000] }, { name: 'Overdue', data: [2000, 3000, 1500, 1000] }])
</script>
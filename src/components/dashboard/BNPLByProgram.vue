<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h3 class="text-lg font-bold text-gray-900">BNPL by Academic Program</h3>
        <p class="text-xs text-gray-500">Breakdown of disbursements across departments</p>
      </div>
    </div>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      <div class="flex justify-center">
        <apexchart type="donut" width="350" :options="chartOptions" :series="chartSeries"></apexchart>
      </div>
      <div class="space-y-4">
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
          <div class="flex justify-between items-center mb-2">
            <div><h4 class="text-sm font-bold text-gray-900">Computer Science</h4><p class="text-xs text-gray-500">487 students</p></div>
            <div class="text-right"><h4 class="text-sm font-bold text-gray-900">$847,392</h4></div>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-1.5"><div class="bg-purple-500 h-1.5 rounded-full" style="width: 80%"></div></div>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
          <div class="flex justify-between items-center mb-2">
            <div><h4 class="text-sm font-bold text-gray-900">Business Admin</h4><p class="text-xs text-gray-500">392 students</p></div>
            <div class="text-right"><h4 class="text-sm font-bold text-gray-900">$624,183</h4></div>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-1.5"><div class="bg-blue-500 h-1.5 rounded-full" style="width: 65%"></div></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const chartOptions = ref({ chart: { type: 'donut' }, labels: ['Computer Science', 'Business Admin', 'Engineering', 'Psychology', 'Other'], colors: ['#8b5cf6', '#3b82f6', '#10b981', '#ec4899', '#14b8a6'], dataLabels: { enabled: false }, legend: { position: 'bottom' } })
const chartSeries = ref([29.8, 21.9, 19.2, 15.1, 14.0])
</script>
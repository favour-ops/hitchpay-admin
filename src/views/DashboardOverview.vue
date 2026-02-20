<template>
  <div class="space-y-6 pb-12">
    <div v-if="store.isLoading" class="text-center py-10 text-gray-500 font-medium">Loading Dashboard Data...</div>
    <template v-else>
      <WelcomeBanner />
      <KpiGrid />
      <ChartsGrid />
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div class="xl:col-span-2 space-y-6">
          <RecentTables />
        </div>
        <div class="space-y-6">
          <BottomMetrics />
        </div>
      </div>
      <BNPLByProgram />
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useDashboardStore } from '../stores/dashboardStore'
import WelcomeBanner from '../components/dashboard/WelcomeBanner.vue'
import KpiGrid from '../components/dashboard/KpiGrid.vue'
import ChartsGrid from '../components/dashboard/ChartsGrid.vue'
import RecentTables from '../components/dashboard/RecentTables.vue'
import BNPLByProgram from '../components/dashboard/BNPLByProgram.vue'
import BottomMetrics from '../components/dashboard/BottomMetrics.vue'

const store = useDashboardStore()

onMounted(() => {
  store.fetchDashboardData() // Triggers the API fetch
})
</script>
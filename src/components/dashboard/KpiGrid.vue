<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="Total BNPL Disbursed" value="$2,847,392" subtext="+$284,392 from last month" trend="12.5%" :isPositive="true" :icon="CurrencyDollarIcon" iconBgClass="bg-purple-50" iconTextClass="text-purple-600" />
      <StatCard title="Outstanding Balance" value="$847,293" subtext="Across 1,247 students" trend="3.2%" :isPositive="false" :icon="WalletIcon" iconBgClass="bg-orange-50" iconTextClass="text-orange-500" />
      <StatCard title="Active Students" value="1,847" subtext="+138 new this month" trend="8.1%" :isPositive="true" :icon="UsersIcon" iconBgClass="bg-blue-50" iconTextClass="text-blue-500" />
      <StatCard title="Repayment Rate" value="94.7%" subtext="Above industry average" trend="15.3%" :isPositive="true" :icon="ChartBarIcon" iconBgClass="bg-green-50" iconTextClass="text-green-500" />
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard title="Average Loan Amount" value="$1,542" subtext="Per student" trend="5.2% vs last quarter" :isPositive="true" :icon="CreditCardIcon" iconBgClass="bg-purple-50" iconTextClass="text-purple-600" />
      <StatCard title="Default Rate" value="2.3%" subtext="Industry avg: 4.1%" trend="0.8% improvement" :isPositive="true" :icon="ShieldExclamationIcon" iconBgClass="bg-red-50" iconTextClass="text-red-500" />
      <StatCard title="Processing Time" value="24 hours" subtext="Average approval time" trend="12 hrs improvement" :isPositive="true" :icon="ClockIcon" iconBgClass="bg-blue-50" iconTextClass="text-blue-500" />
    </div>
  </div>
</template>

<script setup lang="ts">
import StatCard from './StatCard.vue'
import { CurrencyDollarIcon, WalletIcon, UsersIcon, ChartBarIcon, CreditCardIcon, ShieldExclamationIcon, ClockIcon } from '@heroicons/vue/24/outline'
</script>
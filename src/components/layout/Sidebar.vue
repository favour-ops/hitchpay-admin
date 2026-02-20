<template>
  <aside class="w-64 fixed top-4 bottom-4 left-4 rounded-3xl bg-white dark:bg-dark-surface shadow-xl dark:shadow-none border border-slate-100 dark:border-[#1e273b] flex flex-col transition-colors duration-300 z-30">
    
    <div class="px-6 flex items-center gap-3 mt-8 mb-8">
      <div class="w-10 h-10 bg-brand-purple rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md">
        H
      </div>
      <div class="flex flex-col justify-center">
        <span class="text-xl font-bold text-gray-900 dark:text-white leading-none tracking-wide">hitch</span>
        <span class="text-xs font-medium text-gray-500 dark:text-brand-purple leading-none mt-1 tracking-wide">super admin</span>
      </div>
    </div>
    
    <nav class="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar pb-4">
      
      <router-link to="/" class="flex items-center justify-between px-4 py-3.5 rounded-2xl transition-colors" :class="$route.path === '/' ? 'bg-brand-purple/10 dark:bg-[#3b0764] text-brand-purple dark:text-white' : 'hover:bg-gray-50 dark:hover:bg-white/5 text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white'">
        <div class="flex items-center space-x-3">
          <HomeIcon class="w-5 h-5" :class="$route.path === '/' ? 'text-brand-purple dark:text-purple-300' : ''" />
          <span class="text-sm font-semibold">Dashboard</span>
        </div>
      </router-link>

      <router-link to="/institutions" class="flex items-center justify-between px-4 py-3.5 rounded-2xl transition-colors" :class="$route.path.includes('institutions') ? 'bg-brand-purple/10 dark:bg-[#3b0764] text-brand-purple dark:text-white' : 'hover:bg-gray-50 dark:hover:bg-white/5 text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white'">
        <div class="flex items-center space-x-3">
          <BuildingLibraryIcon class="w-5 h-5" :class="$route.path.includes('institutions') ? 'text-brand-purple dark:text-purple-300' : 'text-blue-500'" />
          <span class="text-sm font-medium">Partner Schools</span>
        </div>
      </router-link>

      <router-link to="/customers" class="flex items-center justify-between px-4 py-3.5 rounded-2xl transition-colors" :class="$route.path.includes('customers') ? 'bg-brand-purple/10 dark:bg-[#3b0764] text-brand-purple dark:text-white' : 'hover:bg-gray-50 dark:hover:bg-white/5 text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white'">
        <div class="flex items-center space-x-3">
          <UsersIcon class="w-5 h-5" :class="$route.path.includes('customers') ? 'text-brand-purple dark:text-purple-300' : 'text-orange-400'" />
          <span class="text-sm font-medium">Global Students</span>
        </div>
      </router-link>

      <router-link to="/transactions" class="flex items-center justify-between px-4 py-3.5 rounded-2xl transition-colors" :class="$route.path.includes('transactions') ? 'bg-brand-purple/10 dark:bg-[#3b0764] text-brand-purple dark:text-white' : 'hover:bg-gray-50 dark:hover:bg-white/5 text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white'">
        <div class="flex items-center space-x-3">
          <CreditCardIcon class="w-5 h-5" :class="$route.path.includes('transactions') ? 'text-brand-purple dark:text-purple-300' : 'text-yellow-500'" />
          <span class="text-sm font-medium">Transactions</span>
        </div>
      </router-link>

      <router-link to="/repayments" class="flex items-center justify-between px-4 py-3.5 rounded-2xl transition-colors" :class="$route.path.includes('repayments') ? 'bg-brand-purple/10 dark:bg-[#3b0764] text-brand-purple dark:text-white' : 'hover:bg-gray-50 dark:hover:bg-white/5 text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white'">
        <div class="flex items-center space-x-3">
          <ArrowPathIcon class="w-5 h-5" :class="$route.path.includes('repayments') ? 'text-brand-purple dark:text-purple-300' : 'text-green-500'" />
          <span class="text-sm font-medium">Repayments & Alerts</span>
        </div>
      </router-link>

      <a href="#" class="flex items-center justify-between px-4 py-3.5 rounded-2xl transition-colors hover:bg-gray-50 dark:hover:bg-white/5 text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white">
        <div class="flex items-center space-x-3">
          <ShieldCheckIcon class="w-5 h-5 text-red-400" />
          <span class="text-sm font-medium">BNPL Approvals</span>
        </div>
      </a>

      <a href="#" class="flex items-center justify-between px-4 py-3.5 rounded-2xl transition-colors hover:bg-gray-50 dark:hover:bg-white/5 text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white">
        <div class="flex items-center space-x-3">
          <ChartBarIcon class="w-5 h-5 text-teal-400" />
          <span class="text-sm font-medium">Reports & Analytics</span>
        </div>
      </a>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { 
  HomeIcon, CreditCardIcon, UsersIcon, BuildingLibraryIcon, ShieldCheckIcon, 
  ArrowPathIcon, ChartBarIcon
} from '@heroicons/vue/24/solid'
</script>
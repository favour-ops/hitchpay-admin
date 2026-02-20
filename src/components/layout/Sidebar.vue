<template>
  <aside class="w-64 bg-brand-purple-dark dark:bg-slate-900 h-screen flex flex-col text-white fixed left-0 top-0 z-30 transition-colors duration-200">
    
    <div class="px-6 flex items-center gap-3 mb-10 mt-8">
      <div class="w-9 h-9 bg-brand-purple rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm">
        H
      </div>
      <span class="text-2xl font-bold text-white tracking-tight">
        hitch <span class="font-normal text-sm block -mt-1.5 text-purple-200">pay</span>
      </span>
    </div>
    
    <nav class="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar pb-4">
      <router-link to="/" class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors" :class="$route.path === '/' ? 'bg-white/10 font-bold' : 'hover:bg-white/5 text-purple-100/80 hover:text-white'">
        <HomeIcon class="w-5 h-5" />
        <span class="text-sm">Overview</span>
      </router-link>

      <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors hover:bg-white/5 text-purple-100/80 hover:text-white">
        <BuildingOfficeIcon class="w-5 h-5" />
        <span class="text-sm">Institution Profile</span>
      </a>

      <router-link to="/customers" class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors" :class="$route.path.includes('customers') ? 'bg-white/10 font-bold' : 'hover:bg-white/5 text-purple-100/80 hover:text-white'">
        <UsersIcon class="w-5 h-5" />
        <span class="text-sm">Students</span>
      </router-link>

      <router-link to="/transactions" class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors" :class="$route.path.includes('transactions') ? 'bg-white/10 font-bold' : 'hover:bg-white/5 text-purple-100/80 hover:text-white'">
        <CreditCardIcon class="w-5 h-5" />
        <span class="text-sm">BNPL Transactions</span>
      </router-link>

      <router-link to="/repayments" class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors" :class="$route.path.includes('repayments') ? 'bg-white/10 font-bold' : 'hover:bg-white/5 text-purple-100/80 hover:text-white'">
        <ArrowPathIcon class="w-5 h-5" />
        <span class="text-sm">Repayments</span>
      </router-link>

      <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors hover:bg-white/5 text-purple-100/80 hover:text-white">
        <ChartBarIcon class="w-5 h-5" />
        <span class="text-sm">Reports & Analytics</span>
      </a>

      <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors hover:bg-white/5 text-purple-100/80 hover:text-white">
        <DocumentTextIcon class="w-5 h-5" />
        <span class="text-sm">Invoices</span>
      </a>

      <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors hover:bg-white/5 text-purple-100/80 hover:text-white">
        <BellIcon class="w-5 h-5" />
        <span class="text-sm">Notifications</span>
      </a>

      <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors hover:bg-white/5 text-purple-100/80 hover:text-white">
        <Cog6ToothIcon class="w-5 h-5" />
        <span class="text-sm">Settings</span>
      </a>

      <div class="mt-8 mb-2 bg-gradient-to-br from-orange-400 to-orange-500 p-4 rounded-xl mx-2 shadow-lg">
        <div class="flex items-center space-x-2 mb-2">
          <span class="text-lg">👑</span>
          <span class="font-bold text-sm text-white">Premium Features</span>
        </div>
        <p class="text-orange-50 text-xs mb-3 leading-snug">Unlock advanced analytics and reporting</p>
        <button class="bg-white text-orange-500 font-bold text-xs py-2 px-4 rounded-lg hover:bg-gray-50 transition shadow-sm w-full">
          Upgrade Now
        </button>
      </div>
    </nav>

    <div class="p-4 border-t border-white/10 space-y-1">
      <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors hover:bg-white/5 text-purple-100/80 hover:text-white">
        <QuestionMarkCircleIcon class="w-5 h-5" />
        <span class="text-sm">Help & Support</span>
      </a>
      <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors hover:bg-white/5 text-purple-100/80 hover:text-white">
        <ArrowLeftOnRectangleIcon class="w-5 h-5" />
        <span class="text-sm">Logout</span>
      </a>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { 
  HomeIcon, BuildingOfficeIcon, UsersIcon, CreditCardIcon, ArrowPathIcon, 
  ChartBarIcon, DocumentTextIcon, BellIcon, Cog6ToothIcon, 
  QuestionMarkCircleIcon, ArrowLeftOnRectangleIcon 
} from '@heroicons/vue/24/outline'
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}
.custom-scrollbar:hover::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
}
</style>
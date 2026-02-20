<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-900 flex transition-colors duration-200">
    <Sidebar />
    <div class="flex-1 ml-64 flex flex-col min-h-screen w-full">
      <header class="h-20 bg-white dark:bg-slate-800 border-b border-gray-100 dark:border-slate-700 flex items-center justify-between px-8 sticky top-0 z-20 transition-colors duration-200">
        <div class="relative w-96">
          <input type="text" placeholder="Search customers, transactions..." class="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm bg-gray-50 dark:bg-slate-900 dark:text-white transition-colors" />
          <svg class="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
        
        <div class="flex items-center space-x-6">
          <button @click="toggleDarkMode" class="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition">
            <svg v-if="!isDark" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
            <svg v-else class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
          </button>

          <button class="relative text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
            <span class="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-800"></span>
          </button>

          <div class="flex items-center space-x-3 border-l pl-6 border-gray-200 dark:border-slate-700">
            <div class="text-right">
              <p class="text-sm font-bold text-gray-700 dark:text-white">HitchPay System</p>
              <p class="text-xs text-gray-500 dark:text-gray-400 dark:text-brand-purple">Super Administrator</p>
            </div>
            <div class="h-10 w-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">UoL</div>
          </div>
        </div>
      </header>

      <main class="flex-1 p-8 overflow-y-auto">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import Sidebar from './Sidebar.vue'
import { useDarkMode } from '../../composables/useDarkMode'

const { isDark, toggleDarkMode } = useDarkMode()
</script>
<template>
  <div class="bg-gradient-to-r from-brand-700 to-brand-500 rounded-2xl p-8 text-white shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden">
    <div class="absolute right-0 top-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
    <div class="absolute right-32 bottom-0 w-40 h-40 bg-white opacity-5 rounded-full -mb-20"></div>

    <div class="relative z-10">
      <h1 class="text-3xl font-bold mb-2">Welcome back, Springfield University! 👋</h1>
      <p class="text-brand-100 mb-6 text-sm">Here's what's happening with your BNPL program today</p>
      
      <div class="flex items-center space-x-6 text-xs font-medium">
        <div class="flex items-center text-green-300">
          <span class="w-2.5 h-2.5 bg-green-400 rounded-full mr-2 shadow-[0_0_8px_rgba(74,222,128,0.8)]"></span>
          All Systems Operational
        </div>
        <div class="flex items-center text-brand-100">
          <svg class="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          Last updated: Just now
        </div>
      </div>
    </div>

    <div class="relative z-10 flex space-x-3 mt-6 md:mt-0">
      <button class="bg-white text-brand-700 hover:bg-gray-50 px-5 py-2.5 rounded-lg font-bold transition-all flex items-center shadow-sm text-sm">
        <svg class="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
        Export Report
      </button>
      <button class="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 px-5 py-2.5 rounded-lg font-bold transition-all shadow-md flex items-center text-sm">
        + Add Student
      </button>
    </div>
  </div>
</template>
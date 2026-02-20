<template>
  <div class="h-full pb-8 space-y-6">
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
        <p class="text-sm text-gray-500 dark:text-slate-400 mb-1">Active Institutions</p>
        <h3 class="text-2xl font-bold text-gray-900 dark:text-white">24</h3>
      </div>
      <div class="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
        <p class="text-sm text-gray-500 dark:text-slate-400 mb-1">Pending Onboarding</p>
        <h3 class="text-2xl font-bold text-gray-900 dark:text-white">3</h3>
      </div>
      <div class="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
        <p class="text-sm text-gray-500 dark:text-slate-400 mb-1">Global Default Rate</p>
        <h3 class="text-2xl font-bold text-red-500">1.8%</h3>
      </div>
    </div>

    <div class="bg-white dark:bg-dark-surface rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border transition-colors duration-200">
      <div class="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
        <div>
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">Partner Institutions</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage onboarded schools and their BNPL programs.</p>
        </div>
        <button class="px-5 py-2.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-lg text-sm font-bold shadow-sm transition-colors flex items-center">
          <svg class="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
          Onboard School
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left whitespace-nowrap">
          <thead class="bg-gray-50 dark:bg-slate-900/50 text-xs text-gray-500 dark:text-gray-400 uppercase font-bold border-b border-gray-100 dark:border-slate-700">
            <tr><th class="p-4 pl-6">Institution</th><th class="p-4">Active Students</th><th class="p-4">Total Disbursed</th><th class="p-4">Outstanding</th><th class="p-4">Status</th></tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-slate-700 text-sm text-gray-700 dark:text-gray-300">
            <tr class="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
              <td class="p-4 pl-6 flex items-center space-x-3">
                <div class="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-xs">SU</div>
                <div><p class="font-bold text-gray-900 dark:text-white">Springfield University</p><p class="text-xs text-gray-500 dark:text-gray-400">admin@springfield.edu</p></div>
              </td>
              <td class="p-4">1,847</td>
              <td class="p-4 font-bold dark:text-white">$2,847,392</td>
              <td class="p-4 font-bold dark:text-white">$847,293</td>
              <td class="p-4"><span class="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">Active</span></td>
            </tr>
            <tr class="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
              <td class="p-4 pl-6 flex items-center space-x-3">
                <div class="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 flex items-center justify-center font-bold text-xs">OIT</div>
                <div><p class="font-bold text-gray-900 dark:text-white">Oakland Inst. of Tech</p><p class="text-xs text-gray-500 dark:text-gray-400">finance@oit.edu</p></div>
              </td>
              <td class="p-4">422</td>
              <td class="p-4 font-bold dark:text-white">$650,000</td>
              <td class="p-4 font-bold dark:text-white">$120,400</td>
              <td class="p-4"><span class="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">Active</span></td>
            </tr>
            <tr class="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
              <td class="p-4 pl-6 flex items-center space-x-3">
                <div class="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 flex items-center justify-center font-bold text-xs">CU</div>
                <div><p class="font-bold text-gray-900 dark:text-white">Crestwood University</p><p class="text-xs text-gray-500 dark:text-gray-400">pending@crestwood.edu</p></div>
              </td>
              <td class="p-4">0</td>
              <td class="p-4 font-bold dark:text-white">$0</td>
              <td class="p-4 font-bold dark:text-white">$0</td>
              <td class="p-4"><span class="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-bold">Onboarding</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
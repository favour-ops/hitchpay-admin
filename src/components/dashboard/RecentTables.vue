<template>
  <div class="space-y-6">
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-lg font-bold text-gray-900">Recent BNPL Transactions</h2>
        <router-link to="/transactions" class="text-sm text-brand-600 hover:underline">View All</router-link>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm whitespace-nowrap">
          <thead class="bg-gray-50 text-xs text-gray-500 uppercase font-semibold">
            <tr><th class="p-3">Student</th><th class="p-3">Amount</th><th class="p-3">Status</th></tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr>
              <td class="p-3 font-medium text-gray-900">Michael Chen</td>
              <td class="p-3 font-semibold">$1,225</td>
              <td class="p-3"><span class="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">Paid</span></td>
            </tr>
            <tr>
              <td class="p-3 font-medium text-gray-900">Sarah Johnson</td>
              <td class="p-3 font-semibold">$630</td>
              <td class="p-3"><span class="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">Paid</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 class="text-base font-bold text-gray-900 mb-4">Important Alerts</h3>
        <div class="space-y-3">
          <div class="bg-red-50 border-l-4 border-red-500 p-3 rounded-r-lg">
            <p class="text-sm font-bold text-red-800">42 Overdue Payments</p>
            <p class="text-xs text-red-600">Immediate action required.</p>
          </div>
          <div class="bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded-r-lg">
            <p class="text-sm font-bold text-yellow-800">56 Pending Approvals</p>
            <p class="text-xs text-yellow-600">Awaiting review.</p>
          </div>
        </div>
      </div>
      
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <h3 class="text-base font-bold text-gray-900 mb-4">Recent Activity</h3>
         <div class="space-y-4">
            <div class="flex items-start space-x-3 text-sm">
               <div class="w-2 h-2 mt-1.5 rounded-full bg-green-500 shrink-0"></div>
               <div><p class="text-gray-900 font-medium">Payment received from Michael Chen</p><p class="text-xs text-gray-500">2 hours ago</p></div>
            </div>
         </div>
      </div>
    </div>
  </div>
</template>
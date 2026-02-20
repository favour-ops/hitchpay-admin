import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDashboardStore = defineStore('dashboard', () => {
  const isLoading = ref(false)
  const metrics = ref({ totalDisbursed: 2847392, outstandingBalance: 847293, activeCustomers: 1847, repaymentRate: 94.7 })
  const alerts = ref([
    { id: 1, type: 'danger', message: '42 Overdue Payments', subtext: 'Immediate action required.' },
    { id: 2, type: 'warning', message: '56 Pending Approvals', subtext: 'Awaiting review.' }
  ])

  // Call this from your component's onMounted
  const fetchDashboardData = async () => {
    isLoading.value = true
    try {
      // TODO: Replace with real API call
      // const response = await axios.get('/api/v1/dashboard/metrics')
      // metrics.value = response.data.metrics
      
      // Simulating network delay
      await new Promise(resolve => setTimeout(resolve, 500))
    } catch (error) {
      console.error('Failed to fetch dashboard data', error)
    } finally {
      isLoading.value = false
    }
  }

  return { metrics, alerts, isLoading, fetchDashboardData }
})
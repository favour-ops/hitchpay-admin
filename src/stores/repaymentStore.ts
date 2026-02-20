import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useRepaymentStore = defineStore('repayments', () => {
  const isLoading = ref(false)
  const upcoming = ref<any[]>([])
  const missed = ref<any[]>([])

  const fetchRepayments = async () => {
    isLoading.value = true
    try {
      // TODO: const response = await axios.get('/api/v1/repayments')
      await new Promise(resolve => setTimeout(resolve, 500))
      
      upcoming.value = [
        { id: 'REP-101', customerName: 'Emily Davis', amount: 450, dueDate: 'Jan 22, 2024', status: 'Upcoming' },
        { id: 'REP-102', customerName: 'Michael Chen', amount: 1225, dueDate: 'Jan 25, 2024', status: 'Upcoming' }
      ]
      missed.value = [
        { id: 'REP-099', customerName: 'James Wilson', amount: 300, dueDate: 'Jan 10, 2024', status: 'Missed' }
      ]
    } finally {
      isLoading.value = false
    }
  }

  return { upcoming, missed, isLoading, fetchRepayments }
})
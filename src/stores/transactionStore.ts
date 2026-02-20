import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTransactionStore = defineStore('transactions', () => {
  const isLoading = ref(false)
  const transactions = ref<any[]>([])
  const filterStatus = ref('All')

  const fetchTransactions = async () => {
    isLoading.value = true
    try {
      // TODO: Replace with real API call
      // const response = await axios.get('/api/v1/transactions')
      
      await new Promise(resolve => setTimeout(resolve, 500))
      transactions.value = [
        { id: '#TXN-847293', customerName: 'Michael Chen', type: 'Tuition Payment', amount: 1225, status: 'Paid', date: 'Jan 15, 2024 14:32', method: 'Visa **** 4242' },
        { id: '#TXN-847292', customerName: 'Sarah Johnson', type: 'Monthly Installment', amount: 630, status: 'Paid', date: 'Jan 15, 2024 11:18', method: 'Mastercard **** 8888' },
        { id: '#TXN-847291', customerName: 'David Martinez', type: 'Initial Disbursement', amount: 3200, status: 'Pending', date: 'Jan 14, 2024 16:45', method: 'Bank Transfer' },
        { id: '#TXN-847290', customerName: 'James Wilson', type: 'Late Fee', amount: 50, status: 'Overdue', date: 'Jan 12, 2024 09:22', method: 'Visa **** 1234' }
      ]
    } finally {
      isLoading.value = false
    }
  }

  const filteredTransactions = computed(() => {
    if (filterStatus.value === 'All') return transactions.value
    return transactions.value.filter(t => t.status === filterStatus.value)
  })

  return { transactions, filterStatus, filteredTransactions, isLoading, fetchTransactions }
})
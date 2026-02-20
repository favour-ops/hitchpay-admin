import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCustomerStore = defineStore('customers', () => {
  const isLoading = ref(false)
  const customers = ref<any[]>([])

  const fetchCustomers = async () => {
    isLoading.value = true
    try {
      // TODO: Replace with real API call
      // const response = await axios.get('/api/v1/customers')
      // customers.value = response.data
      
      await new Promise(resolve => setTimeout(resolve, 500))
      // Mock Data payload
      customers.value = [
        { id: 'SPR-1847', name: 'Michael Chen', email: 'mchen@example.com', limit: 5000, balance: 1225, status: 'Active', risk: 'Low' },
        { id: 'SPR-1846', name: 'Sarah Johnson', email: 'sjohnson@example.com', limit: 3000, balance: 630, status: 'Active', risk: 'Low' },
        { id: 'SPR-1845', name: 'David Martinez', email: 'dmartinez@example.com', limit: 4000, balance: 2400, status: 'Pending', risk: 'Medium' }
      ]
    } catch (error) {
      console.error('Error fetching customers', error)
    } finally {
      isLoading.value = false
    }
  }

  return { customers, isLoading, fetchCustomers }
})
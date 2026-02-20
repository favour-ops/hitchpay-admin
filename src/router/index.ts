import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../components/layout/MainLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        { path: '', name: 'Dashboard', component: () => import('../views/DashboardOverview.vue') },
        { path: 'institutions', name: 'Institutions', component: () => import('../views/Institutions.vue') }, 
        { path: 'customers', name: 'Customers', component: () => import('../views/Customers.vue') },
        { path: 'transactions', name: 'Transactions', component: () => import('../views/Transactions.vue') },
        { path: 'repayments', name: 'Repayments', component: () => import('../views/Repayments.vue') },
      ]
    }
  ]
})

export default router
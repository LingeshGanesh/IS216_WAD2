import { createRouter, createWebHistory } from 'vue-router'

import { useAuthStore } from "../stores/auth"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/q1',
      component: () => import('../views/CQ1.vue'),
    },
    {
      path: '/q2',
      component: () => import('../views/CQ2.vue'),
    },
    {
      path: '/q4',
      component: () => import('../views/CQ4.vue'),
    },
    {
      path: '/q5',
      component: () => import('../views/CQ5.vue'),
    },
    {
      path: '/q6',
      component: () => import('../views/CQ6.vue'),
    },
    {
      path: '/q7',
      component: () => import('../views/CQ7.vue'),
    },
    {
      path: '/q8',
      component: () => import('../views/CQ8.vue'),
    },
    {
      path: '/q10',
      component: () => import('../views/CQ10.vue'),
    },
    {
      path: '/q11',
      component: () => import('../views/CQ11.vue'),
    },
    {
      path: '/q12',
      component: () => import('../views/CQ12.vue'),
    },
    {
      path: '/q13',
      component: () => import('../views/CQ13.vue'),
    },
    {
      path: '/q14',
      component: () => import('../views/CQ14.vue'),
    },
    {
      path: '/q15',
      component: () => import('../views/CQ15.vue'),
    },
    {
      path: '/q15',
      component: () => import('../views/CQ15.vue'),
    },
    {
      path: '/q17',
      component: () => import('../views/CQ17.vue'),
    },
    {
      path: '/q18',
      component: () => import('../views/CQ18.vue'),
    },
    {
      path: '/q19/:id',
      component: () => import('../views/CQ19.vue'),
    },
    {
      path: '/sec_a',
      component: () => import('../views/SEC_A.vue'),
    },
    {
      path: '/sec_b1',
      component: () => import('../views/SEC_B1.vue'),
    },
    {
      path: '/sec_b2',
      component: () => import('../views/SEC_B2.vue'),
    },
     {
      path: '/sec_c',
      component: () => import('../views/SEC_C.vue'),
    },
    {
      path: '/sec_d',
      component: () => import('../views/SEC_D.vue'), meta: { requiresAuth: true }
    },
    { path: '/events', component: () => import('../views/SEC_D.vue'), meta: { requiresAuth: true } },
    { path: '/login', component: () => import('../views/LoginView.vue') },
  ],
})

router.beforeEach((to) => {
  if (!to.meta.requiresAuth) return true
  const auth = useAuthStore()
  if (auth.isLoggedIn) return true
  return { path: "/login", query: { redirect: to.fullPath } }
})

export default router

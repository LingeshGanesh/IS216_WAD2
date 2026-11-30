import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/cq6',
      name: 'cq6',
      component: () => import('../views/CQ6.vue'),
    },
    {
      path: '/cq7',
      name: 'cq7',
      component: () => import('../views/CQ7.vue'),
    },
    {
      path: '/cq9',
      name: 'cq9',
      component: () => import('../views/CQ9.vue'),
    },
    {
      path: '/cq10',
      name: 'cq10',
      component: () => import('../views/CQ10.vue'),
    },
    {
      path: '/cq11',
      name: 'cq11',
      component: () => import('../views/CQ11.vue'),
    },
    {
      path: '/cq12',
      name: 'cq12',
      component: () => import('../views/CQ12.vue'),
    },
    {
      path: '/cq13',
      name: 'cq13',
      component: () => import('../views/CQ13.vue'),
    },
    {
      path: '/cq14',
      name: 'cq14',
      component: () => import('../views/CQ14.vue'),
    },
    {
      path: '/cq15',
      name: 'cq15',
      component: () => import('../views/CQ15.vue'),
    },
    {
      path: '/cq16',
      name: 'cq16',
      component: () => import('../views/CQ16.vue'),
    },
    {
      path: '/cq17',
      name: 'cq17',
      component: () => import('../views/CQ17.vue'),
    },
    {
      path: '/sectiona',
      name: 'sectiona',
      component: () => import('../views/SectAVueAxios.vue'),
    },
    {
      path: '/sectionb1',
      name: 'sectionb1',
      component: () => import('../views/SectB1CSS.vue'),
    },
    {
      path: '/sectionb2',
      name: 'sectionb2',
      component: () => import('../views/SectB2CSSFlex.vue'),
    },
    {
      path: '/sectionc',
      name: 'sectionc',
      component: () => import('../views/SectCVueComp.vue'),
    },
     {
      path: '/sectiond',
      name: 'sectiond',
      component: () => import('../views/SectDVueState.vue'),
    },
  ],
})

export default router

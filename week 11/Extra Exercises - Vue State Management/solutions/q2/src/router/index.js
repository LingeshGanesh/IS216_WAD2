import { createRouter, createWebHistory } from "vue-router"

import CoursesView from "../views/CoursesView.vue"
import CourseDetailView from "../views/CourseDetailView.vue"
import PlanView from "../views/PlanView.vue"
import AdminView from "../views/AdminView.vue"
import LoginView from "../views/LoginView.vue"

import { useAuthStore } from "../stores/auth"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", redirect: "/courses" },

    { path: "/courses", component: CoursesView },
    { path: "/courses/:code", component: CourseDetailView },

    { path: "/login", component: LoginView },

    { path: "/plan", component: PlanView, meta: { requiresAuth: true } },

    {
      path: "/admin",
      component: AdminView,
      meta: { requiresAuth: true, requiresRole: "admin" }
    }
  ]
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  /* TODO: Part C
  1) If route needs login and user is not logged in → redirect to /login?redirect=<original>
  Hint: 
  - use to.meta.requiresAuth to check if the route requires login
  - use auth.isLoggedIn to check if the user is logged in
  - use to.query.redirect to get the redirect query parameter
  - use to.fullPath to get the original path
  */
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { path: "/login", query: { redirect: to.fullPath } }
  }

  /* TODO: Part C
    2) If route needs admin role and user is not admin → and alerts “Access denied” and then redirect to /courses
  */
  if (to.meta.requiresRole) {
    const required = to.meta.requiresRole // "admin"
    const role = auth.user?.role

    if (role !== required) {
      alert("Access denied: admin only")
      return { path: "/courses" }
    }
  }

  return true
})

export default router
import { createRouter, createWebHistory } from 'vue-router'

import MoviesView from "../views/MoviesView.vue";
import FavoritesView from "../views/FavoritesView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", redirect: "/movies" },
    { path: "/movies", component: MoviesView },
    { path: "/favorites", component: FavoritesView }
  ]
})

export default router

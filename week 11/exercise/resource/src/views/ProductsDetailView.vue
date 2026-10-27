<script setup>
import { computed, onMounted } from "vue"
import { useRoute, useRouter } from "vue-router"
import { useProductsStore } from "../stores/products"
import { useCartStore } from "../stores/cart"

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()
const cartStore = useCartStore()
const product = computed(() =>
  productsStore.products.find(p => p.id === Number(route.params.id))
)

onMounted(async () => {
  if (productsStore.products.length === 0) {
    await productsStore.fetchProducts()
  }
})
</script>

<template>
  <div>
    <button @click="router.push('/products')">← Back</button>

    <div v-if="product">
      <h2>{{ product.title }}</h2>
      <p>Price: {{ product.price }}</p>
      <p>Description: {{ product.description }}</p>
    </div>

    <button @click="cart.addToCart(product)">Add to cart</button>
  </div>
</template>
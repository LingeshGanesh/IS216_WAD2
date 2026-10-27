import { ref, computed, onMounted } from 'vue'
import { defineStore } from 'pinia'

import axios from 'axios'


export const useCartStore = defineStore('cart', () => {
  // states
  const items = ref([]) // { productId, title, price, qty }

  // getters
  // the following computed() works the same
  // const itemCount = computed(() => items.value.reduce((sum, i) => sum + i.qty, 0))
  const itemCount = computed(() => {
    let count = 0
    for (let item of items.value) {
      count += item.qty
    }
    return count
  })

  // const totalPrice = computed(() => items.value.reduce((sum, i) => sum + i.price * i.qty, 0))
  const totalPrice = computed(() => {
    let total = 0
    for (let item of items.value) {
      total += item.qty * item.price
    }
    return total
  })

  const isEmpty = computed(() => items.value.length === 0)

  function loadCart() {
    const raw = localStorage.getItem(STORAGE_KEY);
    items.value = JSON.parse(raw)

    return items
  }
  
  function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  // actions
  function addToCart(product) {
    const existing = items.value.find((i) => i.productId === product.id)
    if (existing) existing.qty += 1
    else {
      items.value.push({
        productId: product.id,
        title: product.title,
        price: product.price,
        qty: 1,
      })
    }
  }

  function removeFromCart(productId) {
    items.value = items.value.filter((i) => i.productId !== productId)
  }

  function increaseQty(productId) {
    const item = items.value.find((i) => i.productId === productId)
    if (item) item.qty += 1
  }

  function decreaseQty(productId) {
    const item = items.value.find((i) => i.productId === productId)
    if (!item) return
    item.qty -= 1
    if (item.qty <= 0) {
      // remove from cart when the quantity <= 0
      removeFromCart(productId)
    }
  }

  async function checkout(token) {
    console.log(token)
    // checkout call (requires token) 
    const url = 'http://localhost:8000/checkout'
    try {
      const res = await axios.post(
        url,
        { items: items.value },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        },
      )
      console.log(res.data)
      clearCart()
      alert('Checkout successful!')
    } catch (e) {
      console.log(e)
      alert('Checkout failed.')
    }
  }

  function clearCart() {
    items.value = []
  }

  return {
    items,
    itemCount,
    totalPrice,
    isEmpty,
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    checkout,
    clearCart,
    loadCart,
    saveCart
  }
})

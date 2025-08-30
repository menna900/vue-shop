import { reactive, watch } from 'vue'

const savedCart = JSON.parse(localStorage.getItem('cart')) || []

export const cart = reactive({
  items: savedCart
})

export const addToCart = (product) => {
  const existing = cart.items.find(item => item.id === product.id)
  if (existing) {
    existing.quantity++
  } else {
    cart.items.push({ ...product, quantity: 1 })
  }
}

export const increment = (id) => {
  const item = cart.items.find(i => i.id === id)
  if (item) item.quantity++
}

export const decrement = (id) => {
  const item = cart.items.find(i => i.id === id)
  if (item && item.quantity > 1) item.quantity--
}

export const removeItem = (id) => {
  cart.items = cart.items.filter(i => i.id !== id)
}

export const clearCart = () => {
  cart.items = []
}

export const totalPrice = () =>
  cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)

// Save in LocalStorage
watch(
  () => cart.items,
  (newVal) => {
    localStorage.setItem('cart', JSON.stringify(newVal))
  },
  { deep: true }
)
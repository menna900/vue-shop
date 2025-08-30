<template>
  <div>
    <h2 class="mb-3">Products</h2>
    <input
      type="text"
      v-model="search"
      placeholder="Search products..."
      class="form-control mb-4"
    />

    <div class="row row-cols-1 row-cols-md-3 g-4">
      <ProductCard v-for="p in filteredProducts" :key="p.id" :product="p" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import ProductCard from '../components/ProductCard.vue'

const products = ref([])
const filteredProducts = ref([])
const search = ref('')

onMounted(async () => {
  const res = await fetch('https://fakestoreapi.com/products')
  products.value = await res.json()
  filteredProducts.value = products.value
})

watch(search, (val) => {
  filteredProducts.value = products.value.filter(p =>
    p.title.toLowerCase().includes(val.toLowerCase())
  )
})
</script>
<template>
  <div class="col">
    <div class="card h-100">
      <img :src="product.image" class="card-img-top p-3" alt="..." style="height:200px; object-fit:contain;">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">{{ product.title }}</h5>
        <p class="card-text fw-bold">${{ product.price }}</p>
        <button @click="addToCart(product)" class="btn btn-primary mt-auto">
          Add to Cart
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { addToCart } from '../stores/cart'
defineProps({ product: Object })
</script>
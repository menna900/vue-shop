<template>
  <div>
    <h2 class="mb-4">Your Cart</h2>
    <div v-if="cart.items.length === 0" class="alert alert-info">Your cart is empty.</div>

    <table v-else class="table table-bordered align-middle">
      <thead class="table-light">
        <tr>
          <th>Product</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Total</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in cart.items" :key="item.id">
          <td>{{ item.title }}</td>
          <td>${{ item.price }}</td>
          <td>
            <div class="btn-group">
              <button class="btn btn-sm btn-outline-secondary" @click="decrement(item.id)">-</button>
              <span class="px-3">{{ item.quantity }}</span>
              <button class="btn btn-sm btn-outline-secondary" @click="increment(item.id)">+</button>
            </div>
          </td>
          <td>${{ (item.price * item.quantity).toFixed(2) }}</td>
          <td><button class="btn btn-sm btn-danger" @click="removeItem(item.id)">Remove</button></td>
        </tr>
      </tbody>
    </table>

    <div v-if="cart.items.length > 0" class="text-end fw-bold fs-5">
      Total: ${{ totalPrice().toFixed(2) }}
    </div>
  </div>
</template>

<script setup>
import { cart, increment, decrement, removeItem, totalPrice } from '../stores/cart'
</script>
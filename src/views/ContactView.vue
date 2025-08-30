<template>
  <div class="col-md-6 mx-auto">
    <h2>Contact Us</h2>
    <form @submit.prevent="handleSubmit" class="mt-4">
      <div class="mb-3">
        <label class="form-label">Name</label>
        <input v-model="name" type="text" class="form-control" />
        <div v-if="errors.name" class="text-danger small">{{ errors.name }}</div>
      </div>

      <div class="mb-3">
        <label class="form-label">Email</label>
        <input v-model="email" type="email" class="form-control" />
        <div v-if="errors.email" class="text-danger small">{{ errors.email }}</div>
      </div>

      <div class="mb-3">
        <label class="form-label">Message</label>
        <textarea v-model="message" class="form-control"></textarea>
        <div v-if="errors.message" class="text-danger small">{{ errors.message }}</div>
      </div>

      <button class="btn btn-primary" type="submit">Send</button>
    </form>

    <div v-if="success" class="alert alert-success mt-3">
      Thank you for contacting us!
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')
const success = ref(false)
const errors = ref({})

const handleSubmit = () => {
  errors.value = {}
  success.value = false

  if (!name.value) errors.value.name = 'Name is required'
  if (!email.value) errors.value.email = 'Email is required'
  else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email.value)) errors.value.email = 'Invalid email'
  if (!message.value) errors.value.message = 'Message is required'

  if (Object.keys(errors.value).length === 0) {
    success.value = true
    name.value = ''
    email.value = ''
    message.value = ''
  }
}
</script>
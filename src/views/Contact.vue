<template>
  <div>
    <h1 class="mb-4">Contact Us</h1>
    
    <div v-if="successMessage" class="alert alert-success" role="alert">
      {{ successMessage }}
    </div>

    <form @submit.prevent="submitForm">
      <div class="mb-3">
        <label for="name" class="form-label">Name</label>
        <input type="text" class="form-control" :class="{'is-invalid': errors.name}" id="name" v-model="formData.name">
        <div class="invalid-feedback">{{ errors.name }}</div>
      </div>
      
      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input type="email" class="form-control" :class="{'is-invalid': errors.email}" id="email" v-model="formData.email">
        <div class="invalid-feedback">{{ errors.email }}</div>
      </div>
      
      <div class="mb-3">
        <label for="message" class="form-label">Message</label>
        <textarea class="form-control" :class="{'is-invalid': errors.message}" id="message" rows="4" v-model="formData.message"></textarea>
        <div class="invalid-feedback">{{ errors.message }}</div>
      </div>
      
      <button type="submit" class="btn btn-primary">Submit</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const formData = ref({
  name: '',
  email: '',
  message: ''
});

const errors = ref({});
const successMessage = ref('');

const validateForm = () => {
  errors.value = {};
  if (!formData.value.name) {
    errors.value.name = 'Name is required.';
  }
  if (!formData.value.email) {
    errors.value.email = 'Email is required.';
  } else if (!/^\S+@\S+\.\S+$/.test(formData.value.email)) {
    errors.value.email = 'Email is not valid.';
  }
  if (!formData.value.message) {
    errors.value.message = 'Message is required.';
  }
  return Object.keys(errors.value).length === 0;
};

const submitForm = () => {
  if (validateForm()) {
    console.log('Form submitted successfully:', formData.value);
    
    successMessage.value = 'Thank you for contacting us!';
    formData.value.name = '';
    formData.value.email = '';
    formData.value.message = '';
    
    setTimeout(() => {
      successMessage.value = '';
    }, 5000);
  }
};
</script>
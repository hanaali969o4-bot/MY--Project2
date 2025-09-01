<template>
  <div class="col-12">
    <div class="card shadow-sm">
      <div class="card-body">
        <div class="d-flex align-items-center">
          <img :src="item.image" :alt="item.title" class="cart-item-image me-4" />
          <div class="flex-grow-1">
            <h5>{{ item.title }}</h5>
            <p class="mb-1 text-muted">${{ item.price.toFixed(2) }}</p>
            <div class="d-flex align-items-center mt-2">
              <button class="btn btn-sm btn-outline-secondary" @click="decreaseQuantity(item.id)">-</button>
              <span class="mx-2">{{ item.quantity }}</span>
              <button class="btn btn-sm btn-outline-secondary" @click="increaseQuantity(item.id)">+</button>
            </div>
          </div>
          <div class="text-end">
            <p class="mb-1 fw-bold">${{ (item.price * item.quantity).toFixed(2) }}</p>
            <button class="btn btn-danger btn-sm" @click="removeFromCart(item.id)">Remove</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { toRefs } from 'vue';
// استيراد الدوال من مدير الحالة
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../state/cart';

// استقبال الـ Props
const props = defineProps({
  item: {
    type: Object,
    required: true
  }
});
</script>

<style scoped>
.cart-item-image {
  width: 80px;
  height: 80px;
  object-fit: contain;
}
</style>
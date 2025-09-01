<template>
  <div>
    <h1 class="mb-4">Your Shopping Cart</h1>
    
    <div v-if="cartItems.length === 0" class="text-center">
      <p class="lead">Your cart is empty.</p>
      <router-link to="/products" class="btn btn-primary mt-3">Go to Products</router-link>
    </div>
    
    <div v-else>
      <div class="row g-3">
        <div class="col-12" v-for="item in cartItems" :key="item.id">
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
      </div>
      
      <div class="mt-4 pt-3 border-top d-flex justify-content-end align-items-center">
        <h3 class="me-3">Total:</h3>
        <h3 class="text-success">${{ totalCartPrice.toFixed(2) }}</h3>
      </div>

    </div>
  </div>
</template>

<script setup>
import { 
  cartItems, 
  removeFromCart, 
  increaseQuantity, 
  decreaseQuantity, 
  totalCartPrice,
  loadCartFromLocalStorage
} from '../state/cart';
import { onMounted } from 'vue';

onMounted(() => {
  loadCartFromLocalStorage();
});

</script>

<style scoped>
.cart-item-image {
  width: 80px;
  height: 80px;
  object-fit: contain;
}
</style>
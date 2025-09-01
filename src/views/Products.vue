<template>
  <div>
    <h1 class="mb-4">Our Products</h1>
    
    <div class="mb-4">
      <input 
        type="text" 
        class="form-control" 
        placeholder="Search for products..." 
        v-model="searchQuery"
      />
    </div>

    <div v-if="loading" class="text-center">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-2">Loading products...</p>
    </div>
    <div v-else-if="filteredProducts.length > 0" class="row row-cols-1 row-cols-md-3 g-4">
      <div class="col" v-for="product in filteredProducts" :key="product.id">
        <div class="card h-100 shadow-sm">
          <img :src="product.image" class="card-img-top product-image" :alt="product.title" />
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ product.title }}</h5>
            <p class="card-text text-muted flex-grow-1">{{ product.category }}</p>
            <div class="d-flex justify-content-between align-items-center mt-auto">
              <span class="fs-4 fw-bold text-success">${{ product.price.toFixed(2) }}</span>
              <button class="btn btn-primary" @click="addToCart(product)">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="text-center">
      <p class="lead">No products found.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { addToCart } from '../state/cart';

const products = ref([]);
const filteredProducts = ref([]);
const searchQuery = ref('');
const loading = ref(true);

const fetchProducts = async () => {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();
    products.value = data;
    filteredProducts.value = data;
  } catch (error) {
    console.error('Error fetching products:', error);
  } finally {
    loading.value = false;
  }
};

watch(searchQuery, (newQuery) => {
  if (newQuery) {
    filteredProducts.value = products.value.filter(product =>
      product.title.toLowerCase().includes(newQuery.toLowerCase())
    );
  } else {
    filteredProducts.value = products.value;
  }
});

onMounted(() => {
  fetchProducts();
});
</script>

<style scoped>
.product-image {
  height: 200px;
  width: 100%;
  object-fit: contain;
  padding: 15px;
  border-bottom: 1px solid #eee;
}
.card-body {
  padding: 1rem;
}
</style>
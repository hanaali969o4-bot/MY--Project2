<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <a class="navbar-brand" href="#">
        <i class="fas fa-store"></i>
        Tech Store
      </a>
      
      <div class="navbar-nav ms-auto">
        <div class="nav-item">
          <span class="navbar-text">
            <i class="fas fa-shopping-cart"></i>
            Cart: 
            <span class="badge bg-primary ms-1">{{ cartCount }}</span>
          </span>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar',
  props: {
    cartCount: {
      type: Number,
      required: true,
      default: 0
    }
  }
}
</script>

<style scoped>
.navbar-brand {
  font-size: 1.5rem;
  font-weight: bold;
}

.badge {
  font-size: 0.9rem;
  padding: 0.3rem 0.6rem;
  border-radius: 50%;
}

.navbar-text {
  font-size: 1.1rem;
  color: white !important;
}
</style>
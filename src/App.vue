<script setup>
import { RouterView } from 'vue-router'
import TheNavbar from './components/TheNavbar.vue'
</script>

<template>
  <div id="app">
    <TheNavbar />
    <div class="container mt-4">
      <RouterView />
    </div>
  </div>
</template>

<style scoped>
/* Optional: You can add custom styling here if needed */
</style>
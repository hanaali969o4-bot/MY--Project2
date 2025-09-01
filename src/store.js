import { reactive } from 'vue';

export const cartStore = reactive({
  items: [],

  addItem(product) {
    this.items.push(product);
  },

  removeItem(index) {
    this.items.splice(index, 1);
  },

  clearCart() {
    this.items = [];
  },

  get totalItems() {
    return this.items.length;
  },

  get totalPrice() {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
});

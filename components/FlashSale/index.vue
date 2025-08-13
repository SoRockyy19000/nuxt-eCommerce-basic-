<template>
  <div class="w-full my-14">
    <div class="flex items-center">
      <div class="bg-red-500 w-4 h-8 rounded-sm"></div>
      <span class="ml-4 text-[0.8rem] text-red-500 font-medium">Promotion</span>
    </div>

    <div class="flex items-center justify-between my-4">
      <span class="text-black text-[1.2rem] font-semibold">Flash Sales</span>
      <div class="flex space-x-2">
        <button @click="prevPage" :disabled="currentPage === 0"
          class="bg-red-400 flex items-center rounded-lg px-3 py-1 disabled:opacity-50">
          <Icon name="uil:arrow-left" class="text-xl" />
        </button>
        <button @click="nextPage" :disabled="currentPage >= totalPages - 1"
          class="bg-red-400 flex items-center rounded-lg px-3 py-1 disabled:opacity-50">
          <Icon name="uil:arrow-right" class="text-xl" />
        </button>
      </div>
    </div>

    <div class="w-full mx-auto grid grid-cols-5 gap-x-8">
      <div v-for="product in paginatedProducts" :key="product.id" class="w-full rounded-lg">
        <NuxtLink :to="`/product/${product.id}`">
          <img :src="product.image" :alt="product.name"
            class="w-full h-60 object-cover rounded-lg border border-gray-300" />
        </NuxtLink>
        <div class="flex items-center justify-between mt-3">
          <div class="flex flex-col">
            <span class="font-semibold text-[0.9rem]">{{ product.name }}</span>
            <span class="text-red-500 font-semibold text-[0.9rem]">${{ product.price }}</span>
            <span>
              <Icon name="uil:star" v-for="n in product.rating" :key="n" class="text-yellow-400 text-[0.8rem]" />
            </span>
          </div>
          <div class="flex flex-col space-y-2 mr-5">
            <button class="text-gray-500 hover:text-red-500" @click="addToWishlist(product)">
              <Icon name="uil:heart" class="text-[1rem]" />
            </button>
            <button class="text-gray-500 hover:text-green-500">
              <Icon name="uil:cart" class="text-[1rem]" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="flex items-center justify-center mt-4">
      <NuxtLink to="/product" class="py-4 px-10 bg-red-500 text-white text-[0.8rem]">View All Products</NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';

// Store products and pagination
const products = ref([]);
const currentPage = ref(0);
const itemsPerPage = 5;

// Fetch products from JSON file
const fetchProducts = async () => {
  try {
    const response = await fetch('/data/products.json');
    const data = await response.json();
    products.value = data;
  } catch (error) {
    console.error('Error fetching products data:', error);
  }
};

onMounted(fetchProducts);

// Pagination logic
const totalPages = computed(() => Math.ceil(products.value.length / itemsPerPage));
const paginatedProducts = computed(() => {
  const start = currentPage.value * itemsPerPage;
  return products.value.slice(start, start + itemsPerPage);
});

const nextPage = () => {
  if (currentPage.value < totalPages.value - 1) {
    currentPage.value++;
  }
};

const prevPage = () => {
  if (currentPage.value > 0) {
    currentPage.value--;
  }
};

// Add to Wishlist Function
const addToWishlist = (product) => {
  const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

  // Check if product is already in the wishlist
  if (!wishlist.some(item => item.id === product.id)) {
    wishlist.push(product);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    // alert(`${product.name} added to wishlist!`);
  } else {
    alert(`${product.name} is already in your wishlist!`);
  }
};
</script>

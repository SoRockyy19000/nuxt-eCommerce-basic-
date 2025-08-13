<template>
  <div class="banner-slider relative overflow-hidden mt-4">
    <div class="slides flex transition-transform duration-500 ease-in-out"
      :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
      <div v-for="product in products" :key="product.id"
        class="slide w-full h-64 bg-slate-400 flex justify-center items-center text-white text-xl shrink-0">
        <img :src="product.image" :alt="product.name"
          class="w-20 h-20 object-cover rounded-lg border border-gray-300" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
const products = ref([]);
const currentSlide = ref(0);
const totalSlides = ref(0);
let slideInterval = null;

// Fetch product data when the component mounts
const fetchProducts = async () => {
  try {
    const response = await fetch('/data/products.json'); // Adjust path if necessary
    const data = await response.json();
    products.value = data;
    totalSlides.value = data.length; // Set total slides based on data length
  } catch (error) {
    console.error('Error fetching products data:', error);
  }
};

// Auto-slide function 
const nextSlide = () => {
  if (currentSlide.value < totalSlides.value - 1) {
    currentSlide.value++;
  } else {
    // Reset to the first slide smoothly using a temporary transition delay
    setTimeout(() => {
      currentSlide.value = 0;
    }, 0);
  }
};

const autoSlide = () => {
  slideInterval = setInterval(() => {
    nextSlide();
  }, 3000); // Slide every 5 seconds
};

onMounted(() => {
  fetchProducts();
  autoSlide();
});

onBeforeUnmount(() => {
  if (slideInterval) {
    clearInterval(slideInterval);
  }
});
</script>

<style scoped>
.banner-slider {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.slides {
  display: flex;
  transition: transform 0.5s ease-in-out;
}

.slide {
  flex: 0 0 100%;
}
</style>

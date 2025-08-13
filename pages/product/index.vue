<template>
    <div class="w-4/5 container mx-auto my-10">
        <h1 class="text-3xl font-semibold text-center">All Products</h1>

        <!-- Product Grid -->
        <div class="grid grid-cols-4 gap-x-8 my-6">
            <div v-for="product in paginatedProducts" :key="product.id" class=" p-4 rounded-lg shadow-md">
                <NuxtLink :to="`/product/${product.id}`">
                    <img :src="product.image" :alt="product.name" class="w-full h-60 object-cover rounded-lg border" />
                </NuxtLink>
                <div class="mt-3">
                    <h2 class="text-lg font-semibold">{{ product.name }}</h2>
                    <p class="text-red-500 font-bold">${{ product.price }}</p>
                </div>
            </div>
        </div>

        <!-- Pagination Buttons -->
        <div class="flex justify-center space-x-4">
            <button @click="prevPage" :disabled="currentPage === 0"
                class="bg-gray-300 px-4 py-2 rounded-lg disabled:opacity-50">Previous</button>
            <button @click="nextPage" :disabled="currentPage >= totalPages - 1"
                class="bg-blue-500 text-white px-4 py-2 rounded-lg disabled:opacity-50">Next</button>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';

const products = ref([]); // Store all products
const currentPage = ref(0);
const itemsPerPage = 20; // Show 20 products per page

// Fetch product data
const fetchProducts = async () => {
    try {
        const response = await fetch('/data/products.json'); // Adjust path if needed
        const data = await response.json();
        products.value = data;
    } catch (error) {
        console.error('Error fetching products:', error);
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
    if (currentPage.value < totalPages.value - 1) currentPage.value++;
};

const prevPage = () => {
    if (currentPage.value > 0) currentPage.value--;
};
</script>
<template>
    <div class="container mx-auto my-10">
        <div v-if="product" class="flex gap-10">
            <img :src="product.image" :alt="product.name" class="w-96 h-auto rounded-lg border border-gray-300" />
            <div class="flex flex-col space-y-4">
                <h1 class="text-3xl font-semibold">{{ product.name }}</h1>
                <span class="text-red-500 text-xl font-semibold">${{ product.price }}</span>
                <p class="text-gray-700">{{ product.description }}</p>
                <div class="flex items-center space-x-2">
                    <Icon name="uil:star" v-for="n in product.rating" :key="n" class="text-yellow-400 text-xl" />
                </div>
                <button @click="addToCart(product)"
                    class="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600">
                    Add to Cart
                </button>
            </div>
        </div>
        <p v-else class="text-center text-gray-500">Loading...</p>
    </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
import { ref, onMounted } from 'vue';

// Get product ID from URL
const route = useRoute();
const product = ref(null);

// Fetch product details
const fetchProduct = async () => {
    try {
        const response = await fetch('/data/products.json'); // Load products
        const data = await response.json();
        product.value = data.find(item => item.id == route.params.id);
    } catch (error) {
        console.error('Error fetching product data:', error);
    }
};

onMounted(fetchProduct);

// Add to Cart Function
const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
};
</script>
<template>
    <div class="w-full my-14">
        <div class="flex items-center">
            <div class="bg-red-500 w-4 h-8 rounded-sm"></div>
            <span class="ml-4 text-[0.8rem] text-red-500 font-medium">Our Products</span>
        </div>

        <div class="flex items-center justify-between my-4">
            <span class="text-black text-[1.2rem] font-semibold">Explore Our Products</span>
            <div class="flex space-x-2">
                <button @click="prevPage" :disabled="currentPage === 0"
                    class="bg-red-400 flex items-center rounded-lg px-3 py-1 disabled:opacity-50">
                    <Icon name="uil:arrow-left" class="text-xl" />
                </button>
                <button @click="nextPage" :disabled="(currentPage + 1) * itemsPerPage >= products.length"
                    class="bg-red-400 flex items-center rounded-lg px-3 py-1 disabled:opacity-50">
                    <Icon name="uil:arrow-right" class="text-xl" />
                </button>
            </div>
        </div>
        <div class="w-full mx-auto grid grid-cols-5 gap-x-8 gap-y-8">
            <div v-for="product in paginatedProducts" :key="product.id" class="w-full rounded-lg">
                <NuxtLink to="/">
                    <img :src="product.image" :alt="product.name"
                        class="w-full h-60 object-cover rounded-lg border border-gray-300" />
                </NuxtLink>
                <div class="flex items-center justify-between mt-3">
                    <div class="flex flex-col">
                        <span class="font-semibold text-[0.9rem]">{{ product.name }}</span>
                        <span class="text-red-500 font-semibold text-[0.9rem]">${{ product.price }}</span>
                        <span>
                            <Icon name="uil:star" v-for="n in product.rating" :key="n"
                                class="text-yellow-400 text-[0.8rem]" />
                        </span>
                    </div>
                    <div class="flex flex-col space-y-2 mr-5">
                        <button class="text-gray-500 hover:text-red-500">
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

const products = ref([]);
const currentPage = ref(0);
const itemsPerPage = 10; // Show 8 products per page

// Fetch product data when the component mounts
const fetchProducts = async () => {
    try {
        const response = await fetch('/data/products.json');  // Adjust path if necessary
        const data = await response.json();
        products.value = data;
    } catch (error) {
        console.error('Error fetching products data:', error);
    }
};

// Computed property to get paginated products
const paginatedProducts = computed(() => {
    const start = currentPage.value * itemsPerPage;
    return products.value.slice(start, start + itemsPerPage);
});

// Go to the next page
const nextPage = () => {
    if ((currentPage.value + 1) * itemsPerPage < products.value.length) {
        currentPage.value++;
    }
};

// Go to the previous page
const prevPage = () => {
    if (currentPage.value > 0) {
        currentPage.value--;
    }
};

onMounted(() => {
    fetchProducts();
});
</script>

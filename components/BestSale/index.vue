<template>
    <div class="w-full my-14">
        <div class="flex items-center">
            <div class="bg-red-500 w-4 h-8 rounded-sm"></div>
            <span class="ml-4 text-[0.8rem] text-red-500 font-medium">This Month</span>
        </div>

        <div class="flex items-center justify-between mb-6">
            <span class="text-black text-[1.2rem] font-semibold">Best Selling Products</span>
            <div class="flex items-center justify-center">
                <NuxtLink to="/category" class="py-4 px-14 bg-red-500 text-white text-[0.8rem]">View All</NuxtLink>
            </div>
        </div>

        <div class="w-full mx-auto grid grid-cols-5 gap-x-8">
            <div v-for="product in bestSellingProducts" :key="product.id" class="w-full rounded-lg">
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
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';

const products = ref([]);
const itemsPerPage = 5;

const fetchProducts = async () => {
    try {
        const response = await fetch('/data/products.json');
        const data = await response.json();
        products.value = data;
    } catch (error) {
        console.error('Error fetching products data:', error);
    }
};

onMounted(() => {
    fetchProducts();
});

const bestSellingProducts = computed(() => products.value.slice(0, itemsPerPage));
</script>

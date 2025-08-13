<template>
    <div class="w-full h-auto my-4 flex justify-center">
        <div class="w-4/5">
            <!-- Header -->
            <div class="w-full my-4 flex items-center justify-between">
                <span class="text-[1rem] font-semibold">Wishlist ({{ wishlistCount }})</span>
                <button v-if="wishlist.length" class="bg-black text-white text-[0.8rem] px-4 py-2 rounded"
                    @click="moveAllToCart">
                    Move all to bag
                </button>
            </div>

            <!-- No Data Message -->
            <div v-if="wishlist.length === 0" class="w-full flex justify-center py-10">
                <span class="text-gray-500 text-lg">No items in wishlist</span>
            </div>

            <!-- Wishlist Products -->
            <div v-else class="w-full mx-auto grid grid-cols-5 gap-x-6">
                <div v-for="product in wishlist" :key="product.id" class="w-full mb-4">
                    <!-- Product Image -->
                    <NuxtLink to="/" class="w-full flex items-center justify-center">
                        <img :src="product.image" :alt="product.name"
                            class="w-full h-60 object-cover rounded-t-lg border border-gray-300" />
                    </NuxtLink>

                    <!-- Add to Cart Button -->
                    <button
                        class="flex items-center justify-center w-full py-2 bg-black text-white text-[0.9rem] hover:bg-gray-700"
                        @click="moveToCart(product)">
                        <Icon name="uil:shopping-cart-alt" class="text-[0.9rem] mr-2" />
                        Add to Cart
                    </button>

                    <!-- Product Details -->
                    <div class="flex items-start justify-between mt-3">
                        <div class="flex flex-col">
                            <span class="font-semibold text-[0.9rem]">{{ product.name }}</span>
                            <span class="text-red-500 font-semibold text-[0.9rem]">${{ product.price }}</span>
                            <span>
                                <Icon name="uil:star" v-for="n in product.rating" :key="n"
                                    class="text-yellow-400 text-[0.8rem]" />
                            </span>
                        </div>

                        <!-- Remove from Wishlist -->
                        <button @click="removeFromWishlist(product.id)" class="m-2 text-gray-600 hover:text-red-500">
                            <Icon name="uil:trash-alt" class="text-[1rem]" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

// Wishlist array to store products
const wishlist = ref([]);

// Fetch wishlist from local storage
const loadWishlist = () => {
    const storedWishlist = localStorage.getItem('wishlist');
    wishlist.value = storedWishlist ? JSON.parse(storedWishlist) : [];
};

// Save wishlist to local storage
const saveWishlist = () => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist.value));
};

// Compute wishlist count dynamically
const wishlistCount = computed(() => wishlist.value.length);

// Remove product from wishlist
const removeFromWishlist = (productId) => {
    wishlist.value = wishlist.value.filter(product => product.id !== productId);
    saveWishlist(); // Update local storage
};

// Move product to cart (placeholder function)
const moveToCart = (product) => {
    console.log(`Moving ${product.name} to cart`);
    removeFromWishlist(product.id);
};

// Move all wishlist items to cart
const moveAllToCart = () => {
    console.log("Moving all wishlist items to cart");
    wishlist.value = []; // Clear wishlist
    saveWishlist(); // Update local storage
};

// Fetch wishlist when the component is mounted
onMounted(loadWishlist);
</script>

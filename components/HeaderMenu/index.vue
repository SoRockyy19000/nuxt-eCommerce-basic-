<template>
  <div class="bg-gray-100 shadow-md">
    <!-- Header -->
    <header class="flex items-center justify-between max-w-7xl mx-auto px-4 py-3">
      <!-- Logo -->
      <div class="logo">
        <NuxtLink to="/">
          <img src="/images/ROCKYY.png" alt="Logo" class="h-10" />
        </NuxtLink>
      </div>

      <!-- Desktop Navigation -->
      <nav>
        <ul class="flex items-center space-x-6 text-[14px] text-black">
          <li>
            <NuxtLink to="/" class="nav-link">Home</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/about-us" class="nav-link">About</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/contact-us" class="nav-link">Contact</NuxtLink>
          </li>
          <li v-if="isLogin">
            <NuxtLink to="/join-business" class="nav-link">Join Business</NuxtLink>
          </li>
          <li v-else>
            <NuxtLink to="/sign-in" class="nav-link">Sign In</NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Search Bar and Icons -->
      <div class="flex items-center space-x-6">
        <!-- Search Bar -->
        <div class="relative w-[240px] text-[14px]">
          <input type="text" placeholder="What are you looking for?"
            class="w-full pl-3 pr-10 py-1 border rounded-md border-gray-300 focus:outline-none" />
          <button class="absolute right-2 top-1/2 -translate-y-1/2">
            <Icon name="uil:search" class="text-gray-500" />
          </button>
        </div>

        <!-- Wishlist and Cart Icons -->
        <NuxtLink to="/wishlist" class="text-gray-700 relative">
          <Icon name="uil:heart" class="text-xl" />
          <div
            class="w-[12px] h-[12px] bg-red-600 rounded-full absolute top-0 right-0 flex justify-center items-center">
            <span class="text-xs text-white">{{ wishlistCount }}</span>
          </div>
        </NuxtLink>

        <NuxtLink to="/cart" class="text-gray-700 hover:text-red-500">
          <Icon name="uil:shopping-cart-alt" class="text-xl" />
        </NuxtLink>

        <!-- User Profile -->
        <div class="relative group">
          <NuxtLink v-if="isLogin" to="/profile" class="flex items-center space-x-2">
            <div class="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
              <Icon name="uil:user" class="text-white" />
            </div>
            <span class="text-gray-700 text-[14px]">Rockyy San</span>
          </NuxtLink>

          <!-- Dropdown Menu -->
          <div
            class="absolute top-12 right-0 w-48 bg-black shadow-lg rounded-md opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50">
            <ul class="py-2">
              <li>
                <NuxtLink to="/profile" class="dropdown-link">
                  <Icon name="uil:user" class="mr-2" /> My Profile
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/order" class="dropdown-link">
                  <Icon name="uil:shopping-bag" class="mr-2" /> My Orders
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/shop-user" class="dropdown-link">
                  <Icon name="uil:shop" class="mr-2" /> My Shop
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/" class="dropdown-link">
                  <Icon name="uil:signout" class="mr-2" /> Logout
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";

const props = defineProps({
  isLogin: {
    type: Boolean,
    default: false,
  },
});

// Wishlist array to store products
const wishlist = ref([]);

// Fetch wishlist from local storage
const loadWishlist = () => {
  if (process.client) {
    const storedWishlist = localStorage.getItem("wishlist");
    wishlist.value = storedWishlist ? JSON.parse(storedWishlist) : [];
  }
};

// Compute wishlist count dynamically
const wishlistCount = computed(() => wishlist.value.length);

onMounted(loadWishlist);
</script>

<style scoped>
.nav-link {
  @apply text-gray-700 hover:text-red-500 transition-colors duration-200;
}

.nav-link.router-link-active {
  @apply text-red-500 font-semibold;
}

.dropdown-link {
  @apply flex items-center px-4 py-2 hover:bg-gray-500 text-white;
}
</style>

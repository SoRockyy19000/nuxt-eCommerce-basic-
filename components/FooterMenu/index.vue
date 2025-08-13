<template>
  <div class="flex flex-col items-center justify-center bg-gray-800 ">
    <footer class="flex py-1 space-x-16">
      <ul class="relative space-y-1 text-[0.8rem] font-extralight">
        <li class="text-white text-[0.9rem] font-normal">Exclusive</li>
        <li class="text-gray-300">Subscribe</li>
        <li class="text-gray-300">Get 10% off your first order</li>
        <div class="relative w-[15rem] ">
          <input type="email" id="email" placeholder="Email or Phone Number" required
            class="w-full pl-3 pr-10 py-1 border text-white font-extralight bg-gray-800 border-gray-300 rounded-sm focus:outline-none ">
          <button class="absolute flex items-center right-2 top-1/2 -translate-y-1/2">
            <Icon name="uil:navigator" class="text-white text-[0.9rem] " />
          </button>
        </div>
      </ul>
      <ul class="relative space-y-1 text-[0.8rem] font-extralight">
        <li class="text-white text-lg font-normal">Support</li>
        <li class="text-gray-300 text-wrap">Eo2, Street Betong, Boeung Kak 2, Tuol Kouk, Phnom Penh</li>
        <li class="text-gray-300">soengpitou@gmail.com</li>
        <li class="text-gray-300">+855-969680452</li>
      </ul>
      <ul class="space-y-1 text-[0.8rem] font-extralight">
        <li class="text-white text-lg font-normal">Account</li>
        <li class="text-gray-300">My Account</li>
        <li class="text-gray-300">Cart</li>
        <li class="text-gray-300">Wishlist</li>
        <li class="text-gray-300">Shop</li>
      </ul>
      <ul class="space-y-1 text-[0.8rem] font-extralight">
        <li class="text-white text-lg font-normal">Quick Link</li>
        <li class="text-gray-300">Privacy Policy</li>
        <li class="text-gray-300">Terms Of Use</li>
        <li class="text-gray-300">FAQ</li>
        <li class="text-gray-300">Contact</li>
      </ul>
      <ul class="space-y-1 font-extralight">
        <li class="text-white text-[0.9rem] font-normal">Download App</li>
        <li class="text-gray-300">
          <span class="text-[0.8rem]">Save $3 with App New User Only</span>
        </li>
        <li class="text-gray-300 flex space-x-2 p-1 items-center">
          <img src="/images/Qr_Pic.png" class="h-20 p-0.5 bg-white" alt="Qr">
          <div class="flex flex-col space-y-3">
            <NuxtLink to="/" class="flex items-center space-x-2 border p-[0.1rem] rounded-md">
              <img src="/images/play_store.png" class="h-4 ml-1" alt="">
              <div class="flex flex-col ">
                <span class="text-[0.5rem] ">GETTING ON</span>
                <span class="text-[0.7rem] font-medium">Google Play</span>
              </div>
            </NuxtLink>
            <NuxtLink to="/" class="flex items-center space-x-2 border rounded-md">
              <img src="/images/app_store.png" class="h-4 ml-1" alt="">
              <div class="flex flex-col">
                <span class="text-[0.5rem]">Download on the</span>
                <span class="text-[0.7rem] font-medium">App Store</span>
              </div>
            </NuxtLink>
          </div>
        </li>
        <li class="space-x-8 text-[0.9rem] ml-3">
          <NuxtLink to="/">
            <Icon name="uil:facebook-f" class="text-gray-200" />
          </NuxtLink>
          <NuxtLink to="/">
            <Icon name="uil:twitter-alt" class="text-gray-200" />
          </NuxtLink>
          <NuxtLink to="/">
            <Icon name="uil:instagram" class="text-gray-200" />
          </NuxtLink>
          <NuxtLink to="/">
            <Icon name="uil:telegram-alt" class="text-gray-200" />
          </NuxtLink>
        </li>
      </ul>
    </footer>
    <span class="text-gray-400 text-[0.8rem] mb-1">&copy; 2025 Rockyy Babe cutie. All rights reserved.</span>

  </div>
</template>

<script setup>
// JavaScript logic (if any) can go here
</script>

<style scoped>
/* Optional: You can add styles here if needed */
</style>
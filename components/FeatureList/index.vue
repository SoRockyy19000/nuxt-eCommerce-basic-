<template>
  <div class="category-list py-4 flex items-start w-1/3">
    <!-- Category List -->
    <ul class="space-y-3 w-4/5">
      <h2 class="text-[1.2rem] font-semibold">Feature</h2>
      <li>
        <NuxtLink to="/Category" class="text-[0.9rem] hover:underline">New Arrival</NuxtLink>
      </li>
      <li>
        <NuxtLink to="/Category" class="text-[0.9rem] hover:underline">Promotion</NuxtLink>
      </li>
      <li>
        <NuxtLink to="/Category" class="text-[0.9rem] hover:underline">Men & Women</NuxtLink>
      </li>
      <li>
        <NuxtLink to="/Category" class="text-[0.9rem] hover:underline">Most & Popular sales</NuxtLink>
      </li>
      <li>
        <NuxtLink to="/product" class="text-[0.9rem] hover:underline">All Products</NuxtLink>
      </li>
      <li>
        <NuxtLink to="/Category" class="text-[0.9rem] hover:underline">Store</NuxtLink>
      </li>
    </ul>

    <!-- Vertical Line -->
    <div class="border-l-2 border-gray-300 h-full ml-6"></div>
  </div>
</template>


<script setup>

</script>

<style scoped>
.category-list {
  max-width: 600px;
  margin: 0 auto;
}
</style>

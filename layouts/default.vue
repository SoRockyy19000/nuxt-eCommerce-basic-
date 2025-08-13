<template>
  <div class="min-h-screen flex flex-col">
    <header>
      <!-- <TopBanner /> -->
      <HeaderMenu />
    </header>
    <main class="container mx-auto py-6 flex-grow">
      <slot />
    </main>
    <FooterMenu />
  </div>
</template>
<script></script>
<style scoped></style>

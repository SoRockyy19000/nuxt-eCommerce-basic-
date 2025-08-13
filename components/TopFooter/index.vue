<template>
    <div class=" w-full flex items-center justify-center space-x-14 my-12">
        <div class="flex flex-col items-center justify-center">
            <NuxtLink to="/"
                class="w-12 h-12 flex items-center justify-center bg-black rounded-full border-4 border-gray-300 dark:border-gray-500">
                <Icon name="uil:truck" class="text-xl text-white" />
            </NuxtLink>
            <span class="text-[12px] font-semibold">FREE AND FAST DELIVERY</span>
            <span class="text-[10px]">Free delivery for all orders over $140</span>
        </div>
        <div class="flex flex-col items-center justify-center">
            <NuxtLink to="/"
                class="w-12 h-12 p- flex items-center justify-center bg-black rounded-full border-4 border-gray-300 dark:border-gray-500">
                <Icon name="uil:headphones" class="text-xl text-white" />
            </NuxtLink>
            <span class="text-[12px] font-semibold">24/7 CUSTOMER SERVICE</span>
            <span class="text-[10px]">Friendly 24/7 customer support</span>
        </div>
        <div class="flex flex-col items-center justify-center">
            <NuxtLink to="/"
                class="w-12 h-12 p- flex items-center justify-center bg-black rounded-full border-4 border-gray-300 dark:border-gray-500">
                <Icon name="uil:shield-check" class="text-xl text-white" />
            </NuxtLink>
            <span class="text-[12px] font-semibold">MONEY BACK GUARANTEE</span>
            <span class="text-[10px]">We return money within 30 days</span>
        </div>
    </div>
</template>
<template>
    <div class="w-full my-14">
        <div class="flex items-center">
            <div class="bg-red-500 w-4 h-8 rounded-sm"></div>
            <span class="ml-4 text-[0.8rem] text-red-500 font-medium">Categories Products</span>
        </div>
        <div class="flex items-center justify-start my-4">
            <span class="text-black text-[1.2rem] font-semibold">Browse By Category</span>
        </div>
        <div class="flex items-center justify-center space-x-9 mt-8">
            <NuxtLink to="/" class="h-40 w-40 bg-gray-100 border border-gray-400 flex items-center justify-center">
                <Icon name="uil:amazon" class="text-7xl text-gray-500" />
            </NuxtLink>
            <NuxtLink to="/" class="h-40 w-40 bg-gray-100 border border-gray-400 flex items-center justify-center">
                <Icon name="uil:apple" class="text-7xl text-gray-500" />
            </NuxtLink>
            <NuxtLink to="/" class="h-40 w-40 bg-gray-100 border border-gray-400 flex items-center justify-center">
                <Icon name="uil:bitcoin" class="text-7xl text-gray-500" />
            </NuxtLink>
            <NuxtLink to="/" class="h-40 w-40 bg-gray-100 border border-gray-400 flex items-center justify-center">
                <Icon name="uil:apple" class="text-7xl text-gray-500" />
            </NuxtLink>
            <NuxtLink to="/" class="h-40 w-40 bg-gray-100 border border-gray-400 flex items-center justify-center">
                <Icon name="uil:android" class="text-7xl text-gray-500" />
            </NuxtLink>
            <NuxtLink to="/" class="h-40 w-40 bg-gray-100 border border-gray-400 flex items-center justify-center">
                <Icon name="uil:github" class="text-7xl text-gray-500" />
            </NuxtLink>
        </div>
    </div>
</template>
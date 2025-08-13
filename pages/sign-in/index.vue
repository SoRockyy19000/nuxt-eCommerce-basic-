<template>
    <div class="flex items-start justify-center">
        <div class="w-4/5 overflow-hidden bg-slate-90 flex ">
            <div class="flex-1 bg-gray-100">
                <img src="/images/ROCKYY.png" alt="Login Illustration" class="w-full h-full object-cover" />
            </div>
            <div class="flex-1 p-8 flex flex-col justify-center">
                <h1 class="text-2xl font-bold text-gray-800 mb-6">Log in to your account</h1>
                <span class="">Enter your details below</span>
                <form @submit.prevent="handleLogin">
                    <div class="mb-4 mt-8">
                        <input type="email" id="email" placeholder="Email or Phone Number" required
                            class="w-full p-3 border-b border-gray-300 rounded-md focus:outline-none" />
                    </div>
                    <div class="mb-6">
                        <input type="password" id="password" placeholder="Enter your password" required
                            class="w-full p-3 border-b border-gray-300 rounded-md focus:outline-none" />

                    </div>
                    <div class="flex items-center justify-around">
                        <button type="submit"
                            class="w-40 py-3 mr-8 bg-red-500 text-white font-normal rounded-md hover:bg-red-400 transition duration-300">
                            Log In
                        </button>
                        <NuxtLink to="/" class="text-red-500">Forget Password?</NuxtLink>
                    </div>
                </form>
                <div class="flex justify-center mt-6 ">
                    <span class="mr-4">Don't have account yet?</span>
                    <NuxtLink to="/sign-up" class="mt- underline underline-offset-8">Sign Up</NuxtLink>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
useSeoMeta({ title: "Rockyy" });
const handleLogin = () => {
    console.log("Form submitted!");
};
</script>
<style scoped></style>
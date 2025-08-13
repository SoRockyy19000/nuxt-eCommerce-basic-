<template>
    <div class="flex items-start justify-center">
        <div class="w-4/5 overflow-hidden bg-slate-90 flex ">
            <div class="flex-1 bg-gray-10">
                <img src="/images/ROCKYY.png" alt="Login Illustration" class="w-full h-full object-cover" />
            </div>
            <div class="flex-1 p-8 flex flex-col justify-center">
                <h1 class="text-2xl font-bold text-gray-800 mb-6">Create an account</h1>
                <span class="">Enter your details below</span>
                <form @submit.prevent="handleLogin">
                    <div class="mb-4 mt-8">
                        <input type="name" id="name" placeholder="Name" required
                            class="w-full p-3 border-b border-gray-300 rounded-md focus:outline-none" />
                    </div>
                    <div class="mb-4">
                        <input type="email" id="email" placeholder="Email or Phone Number" required
                            class="w-full p-3 border-b border-gray-300 rounded-md focus:outline-none" />
                    </div>
                    <div class="mb-6">
                        <input type="password" id="password" placeholder="Enter your password" required
                            class="w-full p-3 border-b border-gray-300 rounded-md focus:outline-none" />

                    </div>
                    <button type="submit"
                        class="w-full py-3 bg-red-500 text-white font-normal rounded-md hover:bg-red-400 transition duration-300">
                        Create Account
                    </button>
                    <button type="submit"
                        class="w-full py-3 mt-4 text-black font-normal rounded-md border-2 border-gray-500 hover:border-red-500 flex items-center justify-center">
                        <img src="/images/google.jpg" alt="Google-Logo" class="h-5 w-5 mr-2 rounded-full" />
                        Sign up with Google
                    </button>
                </form>
                <div class="flex justify-center mt-6 ">
                    <span class="mr-4">Already have account?</span>
                    <NuxtLink to="/sign-in" class="mt- underline underline-offset-8">Log in</NuxtLink>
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
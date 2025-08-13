<template>
    <div class="w-full h-auto my-6 flex justify-center">
        <div class="w-4/5 flex gap-6">
            <!-- Left Side: Sidebar Navigation -->
            <div class="px-6 py-4">
                <div class="flex flex-col space-y-4">
                    <div>
                        <span class="font-semibold text-[0.9rem]">Manage Your Account</span>
                        <div class="text-[0.8rem] flex flex-col space-y-1 indent-4 mt-1">
                            <span class="cursor-pointer"
                                :class="{ 'text-red-500 font-medium': activeSection === 'profile' }"
                                @click="activeSection = 'profile'">
                                Profile Settings
                            </span>
                            <span class="cursor-pointer"
                                :class="{ 'text-red-500 font-medium': activeSection === 'password' }"
                                @click="activeSection = 'password'">
                                Edit Profile
                            </span>
                            <span class="cursor-pointer"
                                :class="{ 'text-red-500 font-medium': activeSection === 'security' }"
                                @click="activeSection = 'security'">
                                Security
                            </span>
                        </div>
                    </div>
                    <div>
                        <span class="font-semibold text-[0.9rem]">Manage Your Order</span>
                        <div class="text-[0.8rem] flex flex-col space-y-1 indent-4 mt-1">
                            <span class="cursor-pointer"
                                :class="{ 'text-red-500 font-medium': activeSection === 'order-history' }"
                                @click="activeSection = 'order-history'">
                                Order History
                            </span>
                            <span class="cursor-pointer"
                                :class="{ 'text-red-500 font-medium': activeSection === 'wishList' }"
                                @click="activeSection = 'wishList'">
                                WishList
                            </span>
                            <span class="cursor-pointer"
                                :class="{ 'text-red-500 font-medium': activeSection === 'store' }"
                                @click="activeSection = 'store'">
                                Store
                            </span>
                        </div>
                    </div>
                    <NuxtLink to="/shop-user"
                        class="flex items-center justify-center border border-red-400 rounded-lg px-2 py-1 font-semibold text-[0.9rem] text-white bg-red-600 hover:bg-red-5``00">
                        Your Store
                    </NuxtLink>
                    <NuxtLink to="/"
                        class="flex items-center justify-center border border-red-500 hover:bg-red-600 rounded-lg px-2 py-1 font-semibold text-[0.9rem] text-black hover:text-white">
                        Log Out
                        <svg class="w-4 h-4 ml-1 text-gray-800 dark:text-white" aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M20 12H8m12 0-4 4m4-4-4-4M9 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h2" />
                        </svg>
                    </NuxtLink>
                </div>
            </div>

            <!-- Right Side: Content Display -->
            <div class="flex-1 bg-slate-30 p-6">
                <div v-if="activeSection === 'profile'" class="p-6">
                    <h2 class="text-[1.5rem] font-semibold mb-4">Profile Settings</h2>

                    <div class="flex items-start justify-start gap-10">
                        <!-- Profile Picture Section -->
                        <div class="flex flex-col items-center">
                            <img src="/images/Banon_stand.jpg" alt="Profile Picture"
                                class="w-52 h-52 object-cover rounded-full border shadow">

                        </div>

                        <!-- User Info Section -->
                        <div class="flex flex-col space-y-4">
                            <div>
                                <span class="font-semibold text-[1rem]">Username:</span>
                                <span class="ml-2 text-gray-700 text-[0.9rem]">Rockyy San</span>
                            </div>
                            <div>
                                <span class="font-semibold text-[1rem]">Phone Number:</span>
                                <span class="ml-2 text-gray-700 text-[0.9rem]">+855 456 7890</span>
                            </div>
                            <div>
                                <span class="font-semibold text-[1rem]">Email:</span>
                                <span class="ml-2 text-gray-700 text-[0.9rem]">soengpitou@gamil.com</span>
                            </div>
                            <div>
                                <span class="font-semibold text-[1rem]">Address:</span>
                                <span class="ml-2 text-gray-700 text-[0.9rem]">Phnom Penh</span>
                            </div>
                            <div class="flex items-center space-x-2">
                                <span class="font-semibold text-[1rem]">Password:</span>
                                <span class="ml-2 text-gray-700 text-[0.9rem]">
                                    <span v-if="!showPassword">••••••••</span>
                                    <span v-else>mySecretPassword</span>
                                </span>
                                <button @click="togglePassword" class="flex items-center">
                                    <span v-if="showPassword">
                                        <Icon name="uil:eye-slash" class="text-gray-700 text-[0.8rem]" />
                                    </span>
                                    <span v-else>
                                        <Icon name="uil:eye" class="text-gray-700 text-[0.8rem]" />
                                    </span>
                                </button>
                            </div>
                        </div>
                        <div class="mt-auto">
                            <button
                                class="px-2 py-1 border-2 border-red-500 bg-white rounded-lg hover:bg-red-500 hover:text-white"
                                :class="{ 'text-red-500 font-medium': activeSection === 'password' }"
                                @click="activeSection = 'password'">
                                Edit Profile
                                <Icon name="uil:edit" class="text-gray-700 text-[0.8rem]" />
                            </button>
                        </div>
                    </div>

                </div>

                <div v-else-if="activeSection === 'password'">
                    <h2 class="text-xl font-semibold">Change Password</h2>
                    <p>Update your password for better security.</p>
                </div>
                <div v-else-if="activeSection === 'security'">
                    <h2 class="text-xl font-semibold">Security</h2>
                    <p>Manage security settings and two-factor authentication.</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const activeSection = ref("profile"); // Default section
const showPassword = ref(false); // Password visibility toggle

// Function to toggle password visibility
const togglePassword = () => {
    showPassword.value = !showPassword.value;
};
</script>
<script setup>
import { Head, Link } from '@inertiajs/vue3';

defineProps({
    canLogin: Boolean,
    canRegister: Boolean,
    products: Array,
});
</script>

<template>
    <Head title="Welcome to WarungVOC" />

    <div class="bg-gray-50 text-gray-800 min-h-screen">
        <!-- Navbar -->
        <header class="bg-white shadow-sm sticky top-0 z-50">
            <div class="container mx-auto px-6 py-4 flex justify-between items-center">
                <div class="flex items-center space-x-8">
                    <h1 class="text-2xl font-bold text-gray-800">WarungVOCwhqhfyqgwy</h1>
                    <nav class="hidden md:flex items-center space-x-6">
                        <Link :href="route('home')" class="text-gray-600 hover:text-green-600 font-semibold">Home</Link>
                        <Link :href="route('products.index')" class="text-gray-600 hover:text-green-600">Foods</Link>
                    </nav>
                </div>

                <!-- Auth Buttons -->
                <div class="flex items-center space-x-5">
                    <nav v-if="canLogin" class="flex flex-1 justify-end items-center">
                        <Link v-if="$page.props.auth.user" :href="route('dashboard')" class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-semibold">
                            Dashboard
                        </Link>
                        <template v-else>
                            <Link :href="route('login')" class="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 text-sm font-semibold">
                                Log in
                            </Link>
                            <Link v-if="canRegister" :href="route('register')" class="ml-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm font-semibold">
                                Register
                            </Link>
                        </template>
                    </nav>
                </div>
            </div>
        </header>

        <!-- Main Content -->
        <main class="container mx-auto px-6 py-16 md:py-24">
            <!-- Hero Section -->
            <section class="grid md:grid-cols-2 gap-12 items-center">
                <div class="text-center md:text-left">
                    <h1 class="text-4xl md:text-5xl font-bold leading-tight">
                        Delicious Food Menu, <br> in your Gadget
                    </h1>
                    <p class="mt-4 text-lg text-gray-500">Ayo segera pesan makanan favorit anda</p>
                    <Link :href="route('products.index')" class="mt-8 inline-block bg-green-500 text-white font-semibold px-8 py-3 rounded-lg hover:bg-green-600 transition duration-300 ease-in-out transform hover:-translate-y-1">
                        → Pesan
                    </Link>
                </div>
            </section>

            <!-- Debug Props -->
            <section class="bg-yellow-100 p-4 mb-8 rounded-lg">
                <h2 class="font-bold mb-2">DEBUG PROPS</h2>
                <pre>{{ products }}</pre>
            </section>

            <!-- Best Foods Section -->
            <section class="mt-24 md:mt-32">
                <div class="flex justify-between items-center mb-8">
                    <h2 class="text-3xl font-bold">Best Foods</h2>
                    <Link :href="route('products.index')" class="bg-green-500 text-white font-semibold px-6 py-2 rounded-full hover:bg-green-600 transition">
                        Lihat Semua
                    </Link>
                </div>

                <div v-if="products.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <ProductCard
                        v-for="product in products"
                        :key="product.id"
                        :product="product"
                    />
                </div>

                <div v-else class="mt-8 p-8 border-2 border-dashed rounded-lg">
                    <p class="text-gray-500 text-lg text-center">Belum ada produk yang tersedia saat ini.</p>
                </div>
            </section>
        </main>
    </div>
</template>

<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>WarungVOC</title>

    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,600&display=swap" rel="stylesheet" />

    @vite(['resources/js/app.ts'])

</head>

<body class="antialiased bg-gray-50 text-gray-800">
    @inertia
    <div class="min-h-screen">
        <header class="bg-white shadow-sm sticky top-0 z-50">
            <div class="container mx-auto px-6 py-4 flex justify-between items-center">
                <div class="flex items-center space-x-8">
                    <a href="{{ url('/') }}" class="text-2xl font-bold text-gray-800">WarungVOCJHbdh</a>
                    <nav class="hidden md:flex items-center space-x-6">
                        <a href="{{ url('/') }}" class="text-gray-600 hover:text-green-600 font-semibold">Home</a>
                        <a href="{{ route('products.index') }}" class="text-gray-600 hover:text-green-600">Foods</a>
                    </nav>
                </div>

                <div class="flex items-center space-x-5">
                    <a href="{{ url('/cart') }}" class="relative text-gray-600 hover:text-green-600">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span class="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">0</span>
                    </a>


                    @if (Route::has('login'))
                    <div class="hidden sm:flex sm:items-center">
                        @auth
                        <a href="{{ url('/dashboard') }}" class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-semibold">Dashboard</a>
                        <form method="POST" action="{{ route('logout') }}" class="ml-3">
                            @csrf
                            <a href="{{ route('logout') }}"
                                onclick="event.preventDefault(); this.closest('form').submit();"
                                class="text-sm text-gray-600 hover:text-gray-900">
                                Log Out
                            </a>
                        </form>
                        @else
                        <a href="{{ route('login') }}" class="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 text-sm font-semibold">
                            Log in
                        </a>
                        @if (Route::has('register'))
                        <a href="{{ route('register') }}" class="ml-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm font-semibold">
                            Register
                        </a>
                        @endif
                        @endauth
                    </div>
                    @endif
                </div>
            </div>
        </header>

        <main class="container mx-auto px-6 py-16 md:py-24">
            <section class="grid md:grid-cols-2 gap-12 items-center">
                <div class="text-center md:text-left">
                    <h1 class="text-4xl md:text-5xl font-bold leading-tight">
                        Delicious Food Menu, <br> in your Gadget
                    </h1>
                    <p class="mt-4 text-lg text-gray-500">Ayo segera pesan makanan favorit anda</p>
                    <a href="{{ route('products.index') }}" class="mt-8 inline-block bg-green-500 text-white font-semibold px-8 py-3 rounded-lg hover:bg-green-600 transition duration-300 ease-in-out transform hover:-translate-y-1">
                        → Pesan
                    </a>
                </div>
                <div class="flex justify-center">
                </div>
            </section>

            <section class="mt-24 md:mt-32">
                <div class="flex justify-between items-center">
                    <h2 class="text-3xl font-bold">Best Foods</h2>
                    <a href="{{ route('products.index') }}" class="bg-green-500 text-white font-semibold px-6 py-2 rounded-full hover:bg-green-600 transition">
                    </a>
                </div>
                <div class="mt-8 p-8 border-2 border-dashed rounded-lg">
                    <p class="text-gray-500 text-lg text-center">Card Product akan ditampilkan di sini</p>
                </div>
            </section>
        </main>
    </div>
</body>

</html>
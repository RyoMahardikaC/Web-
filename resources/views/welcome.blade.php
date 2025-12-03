@extends('layouts.app')

@section('title', 'Welcome - WarungVOC')

@section('content')
<div class="text-center mb-12">
    <h1 class="text-4xl font-bold text-gray-800 mb-4">Delicious Food Menu</h1>
    <p class="text-xl text-gray-600 mb-8">Ayo segera pesan makanan favorit anda</p>
    <a href="{{ route('products.index') }}" class="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg inline-block">
        → Pesan
    </a>
</div>

<div class="mb-8">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Best Foods</h2>
    <div class="grid md:grid-cols-4 gap-6">
        @forelse($products as $product)
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <div class="h-48 bg-gray-200 flex items-center justify-center">
                    <span class="text-gray-500">No Image</span>
                </div>
                <div class="p-4">
                    <h3 class="font-semibold text-lg mb-2">{{ $product->name }}</h3>
                    <p class="text-gray-600 text-sm mb-3">{{ Str::limit($product->description, 60) }}</p>
                    <p class="text-green-600 font-bold text-lg">Rp {{ number_format($product->price, 0, ',', '.') }}</p>
                </div>
            </div>
        @empty
            <div class="col-span-4 text-center py-12">
                <p class="text-gray-500">Belum ada produk tersedia.</p>
            </div>
        @endforelse
    </div>
</div>
@endsection
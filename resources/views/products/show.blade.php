@extends('layouts.app')

@section('title', $product->name . ' - WarungVOC')

@section('content')
<div class="max-w-2xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
    <div class="h-64 bg-gray-200 flex items-center justify-center">
        <span class="text-gray-500">No Image Available</span>
    </div>
    
    <div class="p-6">
        <h1 class="text-3xl font-bold text-gray-800 mb-4">{{ $product->name }}</h1>
        
        <div class="mb-6">
            <h3 class="text-lg font-semibold text-gray-700 mb-2">Description</h3>
            <p class="text-gray-600 leading-relaxed">{{ $product->description }}</p>
        </div>
        
        <div class="grid md:grid-cols-2 gap-4 mb-6">
            <div>
                <h3 class="text-lg font-semibold text-gray-700 mb-2">Price</h3>
                <p class="text-2xl font-bold text-green-600">Rp {{ number_format($product->price, 0, ',', '.') }}</p>
            </div>
            <div>
                <h3 class="text-lg font-semibold text-gray-700 mb-2">Stock Available</h3>
                <p class="text-xl font-semibold {{ $product->stock > 0 ? 'text-green-600' : 'text-red-600' }}">
                    {{ $product->stock }} {{ $product->stock > 0 ? 'items' : '(Out of Stock)' }}
                </p>
            </div>
        </div>
        
        <div class="flex space-x-4">
            <a href="{{ route('products.edit', $product) }}" 
               class="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-md">
                Edit Product
            </a>
            <a href="{{ route('products.index') }}" 
               class="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md">
                Back to Products
            </a>
            <form method="POST" action="{{ route('products.destroy', $product) }}" class="inline">
                @csrf
                @method('DELETE')
                <button type="submit" 
                        onclick="return confirm('Are you sure you want to delete this product?')"
                        class="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md">
                    Delete Product
                </button>
            </form>
        </div>
    </div>
</div>
@endsection
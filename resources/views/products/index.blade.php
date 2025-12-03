@extends('layouts.app')

@section('title', 'Products - WarungVOC')

@section('content')
<div class="flex justify-between items-center mb-6">
    <h1 class="text-3xl font-bold text-gray-800">All Products</h1>
    <a href="{{ route('products.create') }}" class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg">
        Add New Product
    </a>
</div>

@if(session('success'))
    <div class="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
        {{ session('success') }}
    </div>
@endif

<div class="grid md:grid-cols-3 gap-6">
    @forelse($products as $product)
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <div class="h-48 bg-gray-200 flex items-center justify-center">
                <span class="text-gray-500">No Image</span>
            </div>
            <div class="p-4">
                <h3 class="font-semibold text-lg mb-2">{{ $product->name }}</h3>
                <p class="text-gray-600 text-sm mb-3">{{ $product->description }}</p>
                <p class="text-green-600 font-bold text-lg mb-3">Rp {{ number_format($product->price, 0, ',', '.') }}</p>
                <p class="text-gray-500 text-sm mb-4">Stock: {{ $product->stock }}</p>
                
                <div class="flex space-x-2">
                    <a href="{{ route('products.show', $product) }}" 
                       class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm">
                        View
                    </a>
                    <a href="{{ route('products.edit', $product) }}" 
                       class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm">
                        Edit
                    </a>
                    <form method="POST" action="{{ route('products.destroy', $product) }}" class="inline">
                        @csrf
                        @method('DELETE')
                        <button type="submit" 
                                onclick="return confirm('Are you sure?')"
                                class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm">
                            Delete
                        </button>
                    </form>
                </div>
            </div>
        </div>
    @empty
        <div class="col-span-3 text-center py-12">
            <p class="text-gray-500 text-lg">No products available.</p>
            <a href="{{ route('products.create') }}" class="text-green-500 hover:underline">Add your first product</a>
        </div>
    @endforelse
</div>
@endsection
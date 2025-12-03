<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Menampilkan halaman utama yang berisi semua produk.
     */
    public function index()
    {
        // Mengambil semua data produk, diurutkan dari yang terbaru
        $products = Product::latest()->get();

        // Mengembalikan view dengan data produk
        return view('products.index', [
            'products' => $products
        ]);
    }

    /*
     * Menampilkan form untuk menambah produk baru.
     */
    public function create()
    {
        return view('products.create');
    }

    /*
     * Menyimpan data produk baru ke dalam database.
     */
public function store(Request $request)
{
    // Validasi input dari form
    $request->validate([
        'name'        => 'required|min:5',
        'description' => 'required|min:10',
        'price'       => 'required|numeric|min:0',
        'stock'       => 'required|numeric|min:0'
    ]);

    // Buat produk baru
    Product::create([
        'image'       => null, // Untuk sementara tanpa image
        'name'        => $request->name,
        'description' => $request->description,
        'price'       => $request->price,
        'stock'       => $request->stock
    ]);

    // Redirect ke halaman produk dengan pesan sukses
    return redirect()->route('products.index')->with('success', 'Product created successfully!');
}

    /*
     * Menampilkan detail produk.
     */
    public function show(Product $product)
    {
        return view('products.show', [
            'product' => $product
        ]);
    }

    /*
     * Menampilkan form untuk mengedit produk.
     */
    public function edit(Product $product)
    {
        return view('products.edit', [
            'product' => $product
        ]);
    }

    /*
     * Mengupdate data produk di dalam database.
     */
    public function update(Request $request, Product $product)
    {
        $request->validate([
            'name'        => 'required|min:5',
            'description' => 'required|min:10',
            'price'       => 'required|numeric|min:0',
            'stock'       => 'required|numeric|min:0'
        ]);

        // Update produk
        $product->update([
            'name'        => $request->name,
            'description' => $request->description,
            'price'       => $request->price,
            'stock'       => $request->stock
        ]);

        // Redirect ke halaman produk dengan pesan sukses
        return redirect()->route('products.index')->with('success', 'Product updated successfully!');
    }

    /*
     * Menghapus data produk dari database.
     */
    public function destroy(Product $product)
    {
        // Hapus data produk dari database
        $product->delete();

        // Redirect ke halaman index dengan pesan sukses
        return redirect()->route('products.index')->with('success', 'Product deleted successfully!');
    }
}
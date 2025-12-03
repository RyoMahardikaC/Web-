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
        // Mengambil semua data produk, diurutkan dari yang terbaru, dan dibagi per 10 item per halaman
        $products = Product::latest()->paginate(10);

        // Mengembalikan view 'products.index' dengan data produk
        return view('products.index', compact('products'));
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
        'image'       => 'nullable|required|image|mimes:jpeg,jpg,png|max:2048',
        'name'        => 'required|min:5',
        'description' => 'required|min:10',
        'price'       => 'required|numeric|min:0',
        'stock'       => 'required|numeric|min:0'
    ]);

    // Upload gambar
    $imagePath = null;
    if ($request->hasFile('image')) {
        $image      = $request->file('image');
        $imagePath  = $image->store('products', 'public'); // Menyimpan ke storage/app/public/products
    }

    // Simpan data produk ke database
    Product::create([
        'image'       => $imagePath,
        'name'        => $request->name,
        'description' => $request->description,
        'price'       => $request->price,
        'stock'       => $request->stock
    ]);

    return redirect()->route('products.index')->with(['success' => 'Produk berhasil ditambahkan!']);
}


    /*
     * Menampilkan form untuk mengedit produk.
     */
    public function edit(Product $product)
    {
        return view('products.edit', compact('product'));
    }


    /*
     * Mengupdate data produk di dalam database.
     */
public function update(Request $request, Product $product)
{
    $request->validate([
        'image'       => 'nullable|image|mimes:jpeg,jpg,png|max:2048',
        'name'        => 'required|min:5',
        'description' => 'required|min:10',
        'price'       => 'required|numeric|min:0',
        'stock'       => 'required|numeric|min:0'
    ]);

    $data = [
        'name'        => $request->name,
        'description' => $request->description,
        'price'       => $request->price,
        'stock'       => $request->stock
    ];

    if ($request->hasFile('image')) {
        // Hapus file lama
        if ($product->image && Storage::disk('public')->exists($product->image)) {
            Storage::disk('public')->delete($product->image);
        }

        // Upload file baru
        $data['image'] = $request->file('image')->store('products', 'public');
    }

    $product->update($data);

    return redirect()->route('products.index')->with(['success' => 'Data Berhasil Diubah!']);
}

    /*
     * Menghapus data produk dari database.
     */
    public function destroy(Product $product)

    {
        if ($product->image && Storage::disk('public')->exists($product->image)) {
            Storage::disk('public')->delete($product->image);
    
        }
        // Hapus gambar dari storage
       // Storage::delete('public/products/'. $product->image);

        // Hapus data produk dari database
        $product->delete();

        // Redirect ke halaman index dengan pesan sukses
        return redirect()->route('products.index')->with(['success' => 'Data Berhasil Dihapus!']);
    }
}
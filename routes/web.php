<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ProductController;
use App\Models\Product;
use App\Http\Controllers\WelcomeController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard'); // pastikan ada resources/js/Pages/Dashboard.vue
    })->name('dashboard');
});


// Route::get('/', [WelcomeController::class, 'index'])->name('home');
// routes/web.php

// Route::get('/', function () {
//     $products = \App\Models\Product::latest()->take(4)->get();
//     return Inertia::render('Welcome', [
//         'products' => $products,
//         'canLogin' => Route::has('login'),
//         'canRegister' => Route::has('register'),
//     ]);
// })->name('home');

// Route untuk Products (ini sudah benar)
// Routes produk tanpa autentikasi
Route::get('/products', [ProductController::class, 'index'])->name('products.index');
Route::get('/products/create', [ProductController::class, 'create'])->name('products.create');
Route::post('/products', [ProductController::class, 'store'])->name('products.store');
Route::get('/products/{product}/edit', [ProductController::class, 'edit'])->name('products.edit');
Route::put('/products/{product}', [ProductController::class, 'update'])->name('products.update');
Route::delete('/products/{product}', [ProductController::class, 'destroy'])->name('products.destroy');
Route::get('/products/{product}', [ProductController::class, 'show'])->name('products.show');

// Route::middleware(['auth', 'is.admin'])->group(function () {

//     Route::get('/products', [ProductController::class, 'index'])->name('products.index');
//     // Route::get('/products/create', [ProductController::class, 'create'])->name('products.create');
//     Route::post('/products', [ProductController::class, 'store'])->name('products.store');
//     Route::get('/products/{product}/edit', [ProductController::class, 'edit'])->name('products.edit');
//     Route::put('/products/{product}', [ProductController::class, 'update'])->name('products.update');
//     Route::delete('/products/{product}', [ProductController::class, 'destroy'])->name('products.destroy');
//     Route::get('/products/{product}', [ProductController::class, 'show'])->name('products.show');
// });

// Route::get('/dashboard', function () {
//     return redirect('/');
// })->middleware(['auth', 'verified'])->name('dashboard');


require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
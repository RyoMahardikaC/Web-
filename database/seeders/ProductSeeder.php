<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product; // Jangan lupa tambahkan ini

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Hapus semua data produk yang ada sebelumnya untuk menghindari duplikasi
        // Gunakan delete() karena truncate() tidak bisa digunakan dengan foreign key constraint
        Product::query()->delete();

        // Definisikan data produk yang akan dimasukkan
        $products = [
            [
                'name' => 'Nasi Goreng Spesial',
                'description' => 'Nasi goreng spesial dengan telur mata sapi, ayam suwir, dan kerupuk udang.',
                'price' => 25000,
                'stock' => 50,
                'image' => null, // Kita kosongkan dulu gambarnya
            ],
            [
                'name' => 'Sate Ayam Madura',
                'description' => '10 tusuk sate ayam dengan bumbu kacang khas Madura, disajikan dengan lontong.',
                'price' => 30000,
                'stock' => 30,
                'image' => null,
            ],
            [
                'name' => 'Gado-Gado Siram',
                'description' => 'Sayuran segar direbus dan disiram dengan saus kacang gurih, lengkap dengan telur dan kerupuk.',
                'price' => 20000,
                'stock' => 45,
                'image' => null,
            ],
        ];

        // Looping dan masukkan data ke dalam database
        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
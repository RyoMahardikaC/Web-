<?php

namespace Tests\Feature\Products;

use Tests\TestCase;
use App\Models\Product;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class ProductControllerTest extends TestCase
{
    /** @test */
    public function it_can_store_product_without_image()
    {
        $response = $this->post('/products', [
            'name'        => 'Produk Baru',
            'description' => 'Deskripsi produk baru untuk testing.',
            'price'       => 10000,
            'stock'       => 5,
        ]);

        $response->assertRedirect('/products');
        $this->assertDatabaseHas('products', [
            'name' => 'Produk Baru',
        ]);
    }

    /** @test */
    public function it_can_store_product_with_image()
    {
        Storage::fake('public');

        $response = $this->post('/products', [
            'name'        => 'Produk Bergambar',
            'description' => 'Deskripsi gambar test.',
            'price'       => 20000,
            'stock'       => 3,
            'image'       => UploadedFile::fake()->image('test.jpg'),
        ]);

        $response->assertRedirect('/products');

        $this->assertDatabaseHas('products', [
            'name' => 'Produk Bergambar',
        ]);

        Storage::disk('public')->assertExists('products');
    }

    /** @test */
    public function it_can_delete_product_and_image()
    {
        Storage::fake('public');

        $image = UploadedFile::fake()->image('old.jpg');
        $path = $image->store('products', 'public');

        $product = Product::factory()->create([
            'image' => $path
        ]);

        $response = $this->delete('/products/' . $product->id);

        $response->assertRedirect('/products');
        $this->assertDatabaseMissing('products', [
            'id' => $product->id
        ]);

        Storage::disk('public')->assertMissing($path);
    }
}

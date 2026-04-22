<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $apparel = \App\Models\Category::create([
            'name' => 'Apparel',
            'slug' => 'apparel',
            'image_url' => 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop'
        ]);

        $accessories = \App\Models\Category::create([
            'name' => 'Accessories',
            'slug' => 'accessories',
            'image_url' => 'https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?q=80&w=800&auto=format&fit=crop'
        ]);

        \App\Models\Product::create([
            'category_id' => $apparel->id,
            'name' => 'Premium Oversized Hoodie',
            'slug' => 'premium-oversized-hoodie',
            'description' => 'A heavy-weight, premium cotton hoodie with a relaxed fit and subtle violet accents.',
            'price' => 89.99,
            'stock' => 50,
            'image_url' => 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop'
        ]);

        \App\Models\Product::create([
            'category_id' => $apparel->id,
            'name' => 'Signature Graphic Tee',
            'slug' => 'signature-graphic-tee',
            'description' => 'Soft touch premium tee with our signature minimalist print.',
            'price' => 45.00,
            'stock' => 100,
            'image_url' => 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop'
        ]);

        \App\Models\Product::create([
            'category_id' => $accessories->id,
            'name' => 'Minimalist Street Cap',
            'slug' => 'minimalist-street-cap',
            'description' => 'Adjustable cap with premium embroidery.',
            'price' => 35.00,
            'stock' => 30,
            'image_url' => 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop'
        ]);
    }
}

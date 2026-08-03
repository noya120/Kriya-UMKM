<?php

namespace Database\Seeders;

use App\Models\Kategori;
use App\Models\Produk;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UmkmSeeder extends Seeder
{
    public function run(): void
    {
        // Akun admin pengelola UMKM
        User::firstOrCreate(
            ['email' => 'admin@kriyaumkm.test'],
            [
                'name'     => 'Admin Kriya UMKM',
                'password' => Hash::make('password123'),
                'role'     => 'admin',
            ]
        );

        // Kategori contoh
        $batik = Kategori::firstOrCreate(['nama_kategori' => 'Batik'], [
            'deskripsi' => 'Kain dan produk batik tulis maupun cap.',
        ]);
        $anyamanBambu = Kategori::firstOrCreate(['nama_kategori' => 'Anyaman Bambu'], [
            'deskripsi' => 'Kerajinan anyaman berbahan dasar bambu.',
        ]);
        $anyamanRotan = Kategori::firstOrCreate(['nama_kategori' => 'Anyaman Rotan'], [
            'deskripsi' => 'Kerajinan anyaman berbahan dasar rotan.',
        ]);

        // Produk contoh
        Produk::firstOrCreate(
            ['nama_produk' => 'Kemeja Batik Tulis Mega Mendung'],
            [
                'kategori_id' => $batik->id,
                'bahan'       => 'batik tulis',
                'deskripsi'   => 'Kemeja batik tulis motif Mega Mendung khas Cirebon.',
                'harga'       => 275000,
                'stok'        => 15,
            ]
        );

        Produk::firstOrCreate(
            ['nama_produk' => 'Keranjang Anyaman Bambu Serbaguna'],
            [
                'kategori_id' => $anyamanBambu->id,
                'bahan'       => 'anyaman bambu',
                'deskripsi'   => 'Keranjang serbaguna untuk penyimpanan, dianyam tangan.',
                'harga'       => 85000,
                'stok'        => 30,
            ]
        );

        Produk::firstOrCreate(
            ['nama_produk' => 'Tas Rotan Handmade'],
            [
                'kategori_id' => $anyamanRotan->id,
                'bahan'       => 'anyaman rotan',
                'deskripsi'   => 'Tas tangan berbahan rotan alami, cocok untuk sehari-hari.',
                'harga'       => 150000,
                'stok'        => 20,
            ]
        );
    }
}

<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Produk;
use Illuminate\Http\Request;

class ProdukController extends Controller
{
    // GET /api/produks?search=&kategori_id=
    public function index(Request $request)
    {
        $query = Produk::with('kategori');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('nama_produk', 'like', "%{$search}%")
                  ->orWhere('bahan', 'like', "%{$search}%");
            });
        }

        if ($request->filled('kategori_id')) {
            $query->where('kategori_id', $request->kategori_id);
        }

        return response()->json(
            $query->orderBy('nama_produk')->paginate(10)
        );
    }

    // POST /api/produks
    public function store(Request $request)
    {
        $validated = $request->validate([
            'kategori_id' => 'required|exists:kategoris,id',
            'nama_produk' => 'required|string|max:255',
            'bahan'       => 'nullable|string|max:100',
            'deskripsi'   => 'nullable|string',
            'harga'       => 'required|numeric|min:0',
            'stok'        => 'required|integer|min:0',
        ]);

        $produk = Produk::create($validated);

        return response()->json([
            'message' => 'Produk berhasil ditambahkan.',
            'produk'  => $produk->load('kategori'),
        ], 201);
    }

    // GET /api/produks/{produk}
    public function show(Produk $produk)
    {
        return response()->json($produk->load('kategori'));
    }

    // PUT /api/produks/{produk}
    public function update(Request $request, Produk $produk)
    {
        $validated = $request->validate([
            'kategori_id' => 'required|exists:kategoris,id',
            'nama_produk' => 'required|string|max:255',
            'bahan'       => 'nullable|string|max:100',
            'deskripsi'   => 'nullable|string',
            'harga'       => 'required|numeric|min:0',
            'stok'        => 'required|integer|min:0',
        ]);

        $produk->update($validated);

        return response()->json([
            'message' => 'Produk berhasil diperbarui.',
            'produk'  => $produk->load('kategori'),
        ]);
    }

    // DELETE /api/produks/{produk}
    public function destroy(Produk $produk)
    {
        $produk->delete();

        return response()->json(['message' => 'Produk berhasil dihapus.']);
    }
}

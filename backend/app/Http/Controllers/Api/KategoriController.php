<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Kategori;
use Illuminate\Http\Request;

class KategoriController extends Controller
{
    // GET /api/kategoris
    public function index()
    {
        $kategoris = Kategori::withCount('produks')->orderBy('nama_kategori')->get();

        return response()->json($kategoris);
    }

    // POST /api/kategoris
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_kategori' => 'required|string|max:255|unique:kategoris,nama_kategori',
            'deskripsi'     => 'nullable|string',
        ]);

        $kategori = Kategori::create($validated);

        return response()->json([
            'message'  => 'Kategori berhasil ditambahkan.',
            'kategori' => $kategori,
        ], 201);
    }

    // GET /api/kategoris/{kategori}
    public function show(Kategori $kategori)
    {
        return response()->json($kategori->load('produks'));
    }

    // PUT /api/kategoris/{kategori}
    public function update(Request $request, Kategori $kategori)
    {
        $validated = $request->validate([
            'nama_kategori' => 'required|string|max:255|unique:kategoris,nama_kategori,' . $kategori->id,
            'deskripsi'     => 'nullable|string',
        ]);

        $kategori->update($validated);

        return response()->json([
            'message'  => 'Kategori berhasil diperbarui.',
            'kategori' => $kategori,
        ]);
    }

    // DELETE /api/kategoris/{kategori}
    public function destroy(Kategori $kategori)
    {
        $kategori->delete();

        return response()->json(['message' => 'Kategori berhasil dihapus.']);
    }
}

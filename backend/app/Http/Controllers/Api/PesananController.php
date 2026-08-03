<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pesanan;
use App\Models\Produk;
use Illuminate\Http\Request;

class PesananController extends Controller
{
    // GET /api/pesanans
    // Admin melihat semua pesanan, pembeli hanya melihat pesanan miliknya sendiri.
    public function index(Request $request)
    {
        $query = Pesanan::with(['produk', 'user']);

        if (!$request->user()->isAdmin()) {
            $query->where('user_id', $request->user()->id);
        }

        return response()->json(
            $query->orderByDesc('created_at')->paginate(10)
        );
    }

    // POST /api/pesanans (pembeli melakukan pembelian)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'produk_id' => 'required|exists:produks,id',
            'jumlah'    => 'required|integer|min:1',
        ]);

        $produk = Produk::findOrFail($validated['produk_id']);

        if ($produk->stok < $validated['jumlah']) {
            return response()->json([
                'message' => "Stok tidak mencukupi. Sisa stok: {$produk->stok}.",
            ], 422);
        }

        $pesanan = Pesanan::create([
            'user_id'     => $request->user()->id,
            'produk_id'   => $produk->id,
            'jumlah'      => $validated['jumlah'],
            'total_harga' => $produk->harga * $validated['jumlah'],
            'status'      => 'diproses',
        ]);

        // Kurangi stok produk setelah pesanan dibuat
        $produk->decrement('stok', $validated['jumlah']);

        return response()->json([
            'message' => 'Pesanan berhasil dibuat.',
            'pesanan' => $pesanan->load(['produk', 'user']),
        ], 201);
    }

    // GET /api/pesanans/{pesanan}
    public function show(Request $request, Pesanan $pesanan)
    {
        if (!$request->user()->isAdmin() && $pesanan->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Akses ditolak.'], 403);
        }

        return response()->json($pesanan->load(['produk', 'user']));
    }

    // PUT /api/pesanans/{pesanan} (khusus admin: update status pesanan)
    public function update(Request $request, Pesanan $pesanan)
    {
        $validated = $request->validate([
            'status' => 'required|in:diproses,dikirim,selesai,dibatalkan',
        ]);

        // Jika pesanan dibatalkan, kembalikan stok produk
        if ($validated['status'] === 'dibatalkan' && $pesanan->status !== 'dibatalkan') {
            $pesanan->produk->increment('stok', $pesanan->jumlah);
        }

        $pesanan->update($validated);

        return response()->json([
            'message' => 'Status pesanan berhasil diperbarui.',
            'pesanan' => $pesanan->load(['produk', 'user']),
        ]);
    }

    // DELETE /api/pesanans/{pesanan} (pembeli membatalkan pesanan sendiri selagi masih diproses)
    public function destroy(Request $request, Pesanan $pesanan)
    {
        $isOwner = $pesanan->user_id === $request->user()->id;

        if (!$request->user()->isAdmin() && !$isOwner) {
            return response()->json(['message' => 'Akses ditolak.'], 403);
        }

        if (!$request->user()->isAdmin() && $pesanan->status !== 'diproses') {
            return response()->json([
                'message' => 'Pesanan yang sudah dikirim/selesai tidak bisa dibatalkan.',
            ], 422);
        }

        // Kembalikan stok saat pesanan dibatalkan/dihapus
        if ($pesanan->status !== 'dibatalkan') {
            $pesanan->produk->increment('stok', $pesanan->jumlah);
        }

        $pesanan->delete();

        return response()->json(['message' => 'Pesanan berhasil dibatalkan.']);
    }
}

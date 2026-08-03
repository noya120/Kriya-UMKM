import React, { useEffect, useState, useCallback } from "react";
import api from "../../api/axios";
import SearchBar from "./SearchBar";
import FormProduk from "./FormProduk";
import FormBeli from "../Pesanan/FormBeli";

function ListProduk() {
  const [produks, setProduks] = useState([]);
  const [kategoris, setKategoris] = useState([]);
  const [search, setSearch] = useState("");
  const [kategoriId, setKategoriId] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ last_page: 1 });
  const [showForm, setShowForm] = useState(false);
  const [editingProduk, setEditingProduk] = useState(null);
  const [loading, setLoading] = useState(true);
  const [buyingProduk, setBuyingProduk] = useState(null);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = user?.role === "admin";

  const fetchKategoris = useCallback(async () => {
    try {
      const res = await api.get("/kategoris");
      setKategoris(res.data);
    } catch (err) {
      console.error("Gagal memuat kategori", err);
    }
  }, []);

  const fetchProduks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/produks", {
        params: { search, kategori_id: kategoriId, page },
      });
      setProduks(res.data.data);
      setMeta({ last_page: res.data.last_page, current_page: res.data.current_page });
    } catch (err) {
      console.error("Gagal memuat produk", err);
    } finally {
      setLoading(false);
    }
  }, [search, kategoriId, page]);

  useEffect(() => {
    fetchKategoris();
  }, [fetchKategoris]);

  useEffect(() => {
    fetchProduks();
  }, [fetchProduks]);

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus produk ini?")) return;
    try {
      await api.delete(`/produks/${id}`);
      fetchProduks();
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menghapus produk.");
    }
  };

  const openAddForm = () => {
    setEditingProduk(null);
    setShowForm(true);
  };

  const openEditForm = (produk) => {
    setEditingProduk(produk);
    setShowForm(true);
  };

  return (
    <div className="list-produk">
      <div className="list-header">
        <h2>Katalog Produk Kerajinan Tangan</h2>
        {isAdmin && <button onClick={openAddForm}>+ Tambah Produk</button>}
      </div>

      <SearchBar
        kategoris={kategoris}
        onSearch={(kw) => {
          setSearch(kw);
          setPage(1);
        }}
        onFilterKategori={(id) => {
          setKategoriId(id);
          setPage(1);
        }}
      />

      {loading ? (
        <p>Memuat data...</p>
      ) : produks.length === 0 ? (
        <p>Tidak ada produk ditemukan.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nama Produk</th>
              <th>Kategori</th>
              <th>Bahan</th>
              <th>Harga</th>
              <th>Stok</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {produks.map((p) => (
              <tr key={p.id}>
                <td>{p.nama_produk}</td>
                <td>
                  <span className="badge badge-kategori">{p.kategori?.nama_kategori}</span>
                </td>
                <td>
                  {p.bahan ? <span className="badge badge-bahan">{p.bahan}</span> : "-"}
                </td>
                <td>
                  <span className="harga">Rp {Number(p.harga).toLocaleString("id-ID")}</span>
                </td>
                <td>
                  <span className={`stok-angka ${p.stok <= 5 ? "stok-menipis" : ""}`}>
                    {p.stok}
                  </span>
                </td>
                <td>
                  {isAdmin ? (
                    <>
                      <button onClick={() => openEditForm(p)}>Edit</button>
                      <button onClick={() => handleDelete(p.id)}>Hapus</button>
                    </>
                  ) : (
                    <button disabled={p.stok < 1} onClick={() => setBuyingProduk(p)}>
                      {p.stok < 1 ? "Stok Habis" : "Beli"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
          Sebelumnya
        </button>
        <span>
          Halaman {meta.current_page || 1} / {meta.last_page}
        </span>
        <button
          disabled={page >= meta.last_page}
          onClick={() => setPage((p) => p + 1)}
        >
          Berikutnya
        </button>
      </div>

      {showForm && (
        <FormProduk
          produk={editingProduk}
          kategoris={kategoris}
          onClose={() => setShowForm(false)}
          onSaved={fetchProduks}
        />
      )}

      {buyingProduk && (
        <FormBeli
          produk={buyingProduk}
          onClose={() => setBuyingProduk(null)}
          onSaved={fetchProduks}
        />
      )}
    </div>
  );
}

export default ListProduk;

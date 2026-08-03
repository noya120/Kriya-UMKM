import React, { useCallback, useEffect, useState } from "react";
import api from "../../api/axios";
import FormKategori from "./FormKategori";

function ListKategori() {
  const [kategoris, setKategoris] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = user?.role === "admin";

  const fetchKategoris = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/kategoris");
      setKategoris(res.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchKategoris();
  }, [fetchKategoris]);

  const handleDelete = async (id) => {
    if (!window.confirm("Menghapus kategori akan menghapus semua produk di dalamnya. Lanjutkan?"))
      return;
    try {
      await api.delete(`/kategoris/${id}`);
      fetchKategoris();
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menghapus kategori.");
    }
  };

  return (
    <div className="list-kategori">
      <div className="list-header">
        <h2>Kategori Kerajinan Tangan</h2>
        {isAdmin && (
          <button
            onClick={() => {
              setEditing(null);
              setShowForm(true);
            }}
          >
            + Tambah Kategori
          </button>
        )}
      </div>

      {loading ? (
        <p>Memuat data...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nama Kategori</th>
              <th>Deskripsi</th>
              <th>Jumlah Produk</th>
              {isAdmin && <th>Aksi</th>}
            </tr>
          </thead>
          <tbody>
            {kategoris.map((k) => (
              <tr key={k.id}>
                <td>{k.nama_kategori}</td>
                <td>{k.deskripsi || "-"}</td>
                <td>{k.produks_count ?? 0}</td>
                {isAdmin && (
                  <td>
                    <button
                      onClick={() => {
                        setEditing(k);
                        setShowForm(true);
                      }}
                    >
                      Edit
                    </button>
                    <button onClick={() => handleDelete(k.id)}>Hapus</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showForm && (
        <FormKategori
          kategori={editing}
          onClose={() => setShowForm(false)}
          onSaved={fetchKategoris}
        />
      )}
    </div>
  );
}

export default ListKategori;

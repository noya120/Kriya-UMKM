import React, { useEffect, useState } from "react";
import api from "../../api/axios";

const KOSONG = {
  kategori_id: "",
  nama_produk: "",
  bahan: "",
  deskripsi: "",
  harga: "",
  stok: "",
};

function FormProduk({ produk, kategoris, onClose, onSaved }) {
  const [form, setForm] = useState(KOSONG);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (produk) {
      setForm({
        kategori_id: produk.kategori_id ?? "",
        nama_produk: produk.nama_produk ?? "",
        bahan: produk.bahan ?? "",
        deskripsi: produk.deskripsi ?? "",
        harga: produk.harga ?? "",
        stok: produk.stok ?? "",
      });
    } else {
      setForm(KOSONG);
    }
  }, [produk]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    try {
      if (produk) {
        await api.put(`/produks/${produk.id}`, form);
      } else {
        await api.post("/produks", form);
      }
      onSaved();
      onClose();
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else {
        alert(err.response?.data?.message || "Gagal menyimpan produk.");
      }
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{produk ? "Edit Produk" : "Tambah Produk"}</h3>
        <form onSubmit={handleSubmit}>
          <label>Kategori</label>
          <select
            name="kategori_id"
            value={form.kategori_id}
            onChange={handleChange}
            required
          >
            <option value="">-- Pilih Kategori --</option>
            {kategoris.map((k) => (
              <option key={k.id} value={k.id}>
                {k.nama_kategori}
              </option>
            ))}
          </select>
          {errors.kategori_id && <small className="error">{errors.kategori_id[0]}</small>}

          <label>Nama Produk</label>
          <input
            type="text"
            name="nama_produk"
            value={form.nama_produk}
            onChange={handleChange}
            required
          />
          {errors.nama_produk && <small className="error">{errors.nama_produk[0]}</small>}

          <label>Bahan (mis. batik, anyaman bambu)</label>
          <input type="text" name="bahan" value={form.bahan} onChange={handleChange} />

          <label>Deskripsi</label>
          <textarea name="deskripsi" value={form.deskripsi} onChange={handleChange} />

          <label>Harga (Rp)</label>
          <input
            type="number"
            name="harga"
            value={form.harga}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
          />
          {errors.harga && <small className="error">{errors.harga[0]}</small>}

          <label>Stok</label>
          <input
            type="number"
            name="stok"
            value={form.stok}
            onChange={handleChange}
            min="0"
            required
          />
          {errors.stok && <small className="error">{errors.stok[0]}</small>}

          <div className="modal-actions">
            <button type="submit">Simpan</button>
            <button type="button" onClick={onClose}>
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FormProduk;

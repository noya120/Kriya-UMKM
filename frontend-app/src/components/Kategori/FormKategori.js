import React, { useEffect, useState } from "react";
import api from "../../api/axios";

function FormKategori({ kategori, onClose, onSaved }) {
  const [form, setForm] = useState({ nama_kategori: "", deskripsi: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (kategori) {
      setForm({
        nama_kategori: kategori.nama_kategori ?? "",
        deskripsi: kategori.deskripsi ?? "",
      });
    } else {
      setForm({ nama_kategori: "", deskripsi: "" });
    }
  }, [kategori]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    try {
      if (kategori) {
        await api.put(`/kategoris/${kategori.id}`, form);
      } else {
        await api.post("/kategoris", form);
      }
      onSaved();
      onClose();
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else {
        alert(err.response?.data?.message || "Gagal menyimpan kategori.");
      }
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{kategori ? "Edit Kategori" : "Tambah Kategori"}</h3>
        <form onSubmit={handleSubmit}>
          <label>Nama Kategori</label>
          <input
            type="text"
            name="nama_kategori"
            value={form.nama_kategori}
            onChange={handleChange}
            required
          />
          {errors.nama_kategori && (
            <small className="error">{errors.nama_kategori[0]}</small>
          )}

          <label>Deskripsi</label>
          <textarea name="deskripsi" value={form.deskripsi} onChange={handleChange} />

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

export default FormKategori;

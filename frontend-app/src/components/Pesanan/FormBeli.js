import React, { useState } from "react";
import api from "../../api/axios";

function FormBeli({ produk, onClose, onSaved }) {
  const [jumlah, setJumlah] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const total = (Number(produk.harga) * Number(jumlah || 0)).toLocaleString("id-ID");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/pesanans", {
        produk_id: produk.id,
        jumlah: Number(jumlah),
      });
      alert("Pesanan berhasil dibuat!");
      onSaved();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Gagal membuat pesanan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Beli: {produk.nama_produk}</h3>
        <p>Harga satuan: Rp {Number(produk.harga).toLocaleString("id-ID")}</p>
        <p>Stok tersedia: {produk.stok}</p>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <label>Jumlah</label>
          <input
            type="number"
            min="1"
            max={produk.stok}
            value={jumlah}
            onChange={(e) => setJumlah(e.target.value)}
            required
          />
          <p>
            <strong>Total: Rp {total}</strong>
          </p>
          <div className="modal-actions">
            <button type="submit" disabled={loading || produk.stok < 1}>
              {loading ? "Memproses..." : "Konfirmasi Beli"}
            </button>
            <button type="button" onClick={onClose}>
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FormBeli;

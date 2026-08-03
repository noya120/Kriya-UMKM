import React, { useCallback, useEffect, useState } from "react";
import api from "../../api/axios";

const STATUS_LABEL = {
  diproses: "Diproses",
  dikirim: "Dikirim",
  selesai: "Selesai",
  dibatalkan: "Dibatalkan",
};

function ListPesanan() {
  const [pesanans, setPesanans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ last_page: 1 });

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = user?.role === "admin";

  const fetchPesanans = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/pesanans", { params: { page } });
      setPesanans(res.data.data);
      setMeta({ last_page: res.data.last_page, current_page: res.data.current_page });
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchPesanans();
  }, [fetchPesanans]);

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.put(`/pesanans/${id}`, { status });
      fetchPesanans();
    } catch (err) {
      alert(err.response?.data?.message || "Gagal memperbarui status.");
    }
  };

  const handleBatalkan = async (id) => {
    if (!window.confirm("Batalkan pesanan ini?")) return;
    try {
      await api.delete(`/pesanans/${id}`);
      fetchPesanans();
    } catch (err) {
      alert(err.response?.data?.message || "Gagal membatalkan pesanan.");
    }
  };

  return (
    <div className="list-pesanan">
      <div className="list-header">
        <h2>{isAdmin ? "Semua Pesanan Pembeli" : "Pesanan Saya"}</h2>
      </div>

      {loading ? (
        <p>Memuat data...</p>
      ) : pesanans.length === 0 ? (
        <p>Belum ada pesanan.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Produk</th>
              {isAdmin && <th>Pembeli</th>}
              <th>Jumlah</th>
              <th>Total</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {pesanans.map((p) => (
              <tr key={p.id}>
                <td>{p.produk?.nama_produk}</td>
                {isAdmin && <td>{p.user?.name}</td>}
                <td>{p.jumlah}</td>
                <td>
                  <span className="harga">Rp {Number(p.total_harga).toLocaleString("id-ID")}</span>
                </td>
                <td>
                  {isAdmin ? (
                    <select
                      value={p.status}
                      onChange={(e) => handleUpdateStatus(p.id, e.target.value)}
                    >
                      {Object.entries(STATUS_LABEL).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className={`badge badge-status-${p.status}`}>
                      {STATUS_LABEL[p.status]}
                    </span>
                  )}
                </td>
                <td>
                  {p.status === "diproses" && (
                    <button onClick={() => handleBatalkan(p.id)}>Batalkan</button>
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
    </div>
  );
}

export default ListPesanan;

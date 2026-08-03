import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
} from "react-router-dom";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import ListProduk from "./components/Produk/ListProduk";
import ListKategori from "./components/Kategori/ListKategori";
import ListPesanan from "./components/Pesanan/ListPesanan";
import api from "./api/axios";
import "./App.css";

function isLoggedIn() {
  return !!localStorage.getItem("token");
}

function ProtectedRoute({ children }) {
  return isLoggedIn() ? children : <Navigate to="/login" replace />;
}

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (e) {
      // token mungkin sudah tidak valid, tetap lanjut logout di sisi client
    }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="brand">Kriya UMKM — E-Commerce Kerajinan Tangan</div>
      {isLoggedIn() && (
        <div className="nav-links">
          <Link to="/produk">Produk</Link>
          <Link to="/kategori">Kategori</Link>
          <Link to="/pesanan">{user?.role === "admin" ? "Semua Pesanan" : "Pesanan Saya"}</Link>
          <span className="user-info">
            {user?.name} ({user?.role})
          </span>
          <button onClick={handleLogout}>Keluar</button>
        </div>
      )}
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/produk"
            element={
              <ProtectedRoute>
                <ListProduk />
              </ProtectedRoute>
            }
          />
          <Route
            path="/kategori"
            element={
              <ProtectedRoute>
                <ListKategori />
              </ProtectedRoute>
            }
          />
          <Route
            path="/pesanan"
            element={
              <ProtectedRoute>
                <ListPesanan />
              </ProtectedRoute>
            }
          />
          <Route
            path="/"
            element={<Navigate to={isLoggedIn() ? "/produk" : "/login"} replace />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

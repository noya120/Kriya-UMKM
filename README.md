# Kriya UMKM — E-Commerce Kerajinan Tangan

Aplikasi web e-commerce sederhana untuk UMKM produk kerajinan tangan (batik, anyaman bambu, anyaman rotan, dsb). Dibangun sebagai proyek tugas kuliah, dengan backend REST API dan frontend terpisah.

## Fitur

- Autentikasi (register & login) dengan token, menggunakan Laravel Sanctum
- Role pengguna: **admin** (kelola produk, kategori, dan status pesanan) dan **pembeli** (lihat produk, buat pesanan)
- CRUD kategori & produk (khusus admin)
- Pembeli dapat membuat, melihat, dan membatalkan pesanan
- Admin dapat melihat semua pesanan dan mengubah statusnya

## Tech Stack

**Backend**
- Laravel (PHP)
- Laravel Sanctum (autentikasi berbasis token)
- PostgreSQL

**Frontend**
- React
- React Router
- Axios

## Struktur Proyek

```
kriya-umkm/
├── backend/          # Laravel REST API
│   ├── app/
│   │   ├── Http/Controllers/Api/
│   │   ├── Http/Middleware/
│   │   └── Models/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   └── routes/api.php
│
└── frontend-app/      # React SPA
    └── src/
        ├── api/
        └── components/
            ├── Auth/
            ├── Kategori/
            ├── Produk/
            └── Pesanan/
```

## Cara Menjalankan di Lokal

### 1. Backend (Laravel)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate

# Buat database PostgreSQL terlebih dahulu, misal:
# createdb kriya_umkm

# Sesuaikan koneksi database di file .env:
# DB_CONNECTION=pgsql
# DB_HOST=127.0.0.1
# DB_PORT=5432
# DB_DATABASE=kriya_umkm
# DB_USERNAME=postgres
# DB_PASSWORD=

php artisan migrate --seed

php artisan serve
```
Backend akan berjalan di `http://localhost:8000`.

### 2. Frontend (React)

```bash
cd frontend-app
npm install
npm start
```
Frontend akan berjalan di `http://localhost:3000` dan terhubung ke backend melalui API.

> Pastikan URL API di `frontend-app/src/api/axios.js` sudah sesuai dengan alamat backend kamu.

## Akun Contoh (dari seeder)

| Role  | Email                     | Password    |
|-------|---------------------------|-------------|
| Admin | admin@kriyaumkm.test      | password123 |

## Catatan

Proyek ini dibuat untuk keperluan pembelajaran/tugas kuliah, dan digunakan sebagai bagian dari portofolio magang.

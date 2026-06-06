# Knowledge Test - Fullstack Developer

Aplikasi manajemen transaksi berbasis web yang dibuat sebagai bagian dari proses rekrutmen Fullstack Developer PT Widya Inovasi Indonesia.

## Teknologi yang Digunakan

### Backend

* NestJS
* Prisma ORM
* PostgreSQL
* JWT Authentication

### Frontend

* Nuxt 4
* Vue 3
* Nuxt UI
* TanStack Vue Table

### Monorepo

* Turborepo
* PNPM Workspace

---

# Fitur

## Autentikasi

* Login menggunakan username dan password
* Autentikasi menggunakan JWT
* Proteksi halaman transaksi
* User admin default yang disimpan di database

## Manajemen Transaksi

* Melihat daftar transaksi
* Filter transaksi berdasarkan rentang tanggal
* Menambahkan transaksi
* Mengubah transaksi
* Menghapus transaksi
* Generate kode transaksi otomatis
* Perhitungan total harga otomatis

---

# Konfigurasi Produk

| Produk     | Harga  |
| ---------- | ------ |
| Oli        | 20.000 |
| Tambal Ban | 10.000 |
| Asuransi   | 15.000 |

---

# Metode Pembayaran

* Gopay
* E-Money
* Shopee
* Cash

---

# Requirements

Pastikan perangkat telah terinstall:

* Node.js versi 22 atau lebih baru
* PNPM versi 10 atau lebih baru
* PostgreSQL versi 14 atau lebih baru

Verifikasi instalasi:

```bash
node -v
pnpm -v
psql --version
```

---

# Instalasi

Clone repository:

```bash
git clone <repository-url>
cd knowledge-test
```

Install seluruh dependency:

```bash
pnpm install
```

---

# Konfigurasi Environment

## Backend

Salin file environment contoh:

```bash
cp apps/api/.env.example apps/api/.env
```

Windows:

```powershell
copy apps\api\.env.example apps\api\.env
```

Kemudian sesuaikan isi file `.env` dengan konfigurasi PostgreSQL lokal.

Contoh:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/knowledge_test?schema=public"

JWT_SECRET="super-secret-key"

JWT_EXPIRES_IN="1d"
```

---

## Frontend

Salin file environment contoh:

```bash
cp apps/web/.env.example apps/web/.env
```

Windows:

```powershell
copy apps\web\.env.example apps\web\.env
```

Contoh:

```env
NUXT_PUBLIC_API_BASE_URL="http://localhost:3000"
```

---

# Setup Database

Jalankan migration:

```bash
cd apps/api

pnpm prisma migrate deploy
```

Generate Prisma Client:

```bash
pnpm prisma generate
```

Jalankan seed data:

```bash
npx tsx prisma/seed.ts
```

---

# Akun Default

```text
Username : admin
Password : admin123
```

---

# Menjalankan Aplikasi

Dari root project jalankan:

```bash
pnpm dev
```

Perintah tersebut akan menjalankan frontend dan backend secara bersamaan.

---

# URL Aplikasi

Frontend:

```text
http://localhost:3001
```

Backend:

```text
http://localhost:3000
```

---

# Endpoint API

## Authentication

### Login

```http
POST /auth/login
```

Contoh Request Body:

```json
{
  "username": "admin",
  "password": "admin123"
}
```

---

## Transaksi

### Mendapatkan Seluruh Transaksi

```http
GET /transactions
```

### Filter Berdasarkan Tanggal

```http
GET /transactions?from=YYYY-MM-DD&to=YYYY-MM-DD
```

### Mendapatkan Detail Transaksi

```http
GET /transactions/:id
```

### Menambahkan Transaksi

```http
POST /transactions
```

### Mengubah Transaksi

```http
PATCH /transactions/:id
```

### Menghapus Transaksi

```http
DELETE /transactions/:id
```

---

# Struktur Project

```text
knowledge-test
│
├── apps
│   ├── api
│   │   ├── prisma
│   │   ├── src
│   │   └── .env.example
│   │
│   └── web
│       ├── app
│       └── .env.example
│
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── README.md
```

---

# Asumsi

* Backend berjalan pada port `3000`
* Frontend berjalan pada port `3001`
* PostgreSQL berjalan secara lokal
* User admin default dibuat melalui proses seed database

---

# Informasi Tambahan

* Kode transaksi dibuat otomatis oleh backend dengan format:

```text
T-XXXXXXXX
```

* Total harga dihitung otomatis oleh backend menggunakan rumus:

```text
harga_satuan × kuantitas
```

* Harga produk dikontrol oleh backend dan tidak dapat dimanipulasi dari sisi frontend.

* Autentikasi menggunakan JWT.

* Prisma digunakan sebagai ORM dan migration tool.

* TanStack Vue Table digunakan untuk menampilkan data transaksi.

* Struktur project menggunakan Turborepo Monorepo agar frontend dan backend dapat dikelola dalam satu repository.

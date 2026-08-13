# 1. Judul Proyek

Toko Sembako Ariesta — Website Katalog & Sistem Manajemen Inventaris Berbasis REST API dengan Fitur Tanya AI

# 2. Deskripsi Proyek

Toko Sembako Ariesta adalah aplikasi web full-stack yang dirancang untuk membantu UMKM sembako milik Ibu Aries dalam mengelola inventaris toko serta memberikan pelayanan informasi otomatis kepada pelanggan. Aplikasi ini memisahkan akses antara pelanggan umum dan admin/kasir:

Sisi Pelanggan: Menyediakan katalog sembako interaktif yang terintegrasi secara dinamis dengan backend, dilengkapi fitur pencarian/filter kategori, serta asisten obrolan interaktif (Tanya AI) untuk menjawab pertanyaan umum seputar toko secara real-time.

Sisi Admin: Menyediakan halaman Dashboard Admin terproteksi yang memungkinkan Ibu Aries atau kasir untuk menambah, memperbarui harga/stok, serta menghapus data produk secara instan tanpa perlu bantuan teknis programmer.

# 3. Struktur Folder
   
PAWAntara-[Kelas]-UCP1-[NIM]/

├── data/

│   ├── database.sqlite  # Database SQLite untuk menyimpan produk & akun

│   └── products.js           # Fungsi pembantu/interaksi database produk

├── middleware/

│   ├── auth.js               # Middleware proteksi login (Dashboard & API CRUD)

│   └── logger.js             # Middleware custom pencatat log request terminal

├── public/

│   ├── css/

│   │   └── style.css         # Styling CSS kustom & responsive layout

│   └── js/

│       ├── admin.js          # Fetch API untuk Login, Logout, & CRUD Dashboard

│       ├── chat.js           # Fetch API & manipulasi DOM untuk Tanya AI

│       └── main.js           # Script umum (Hamburger Menu Navbar Mobile)

├── routes/

│   ├── api.js                # REST API endpoints (Login, Logout, CRUD, Chat)

│   └── web.js                # Route navigasi halaman EJS (/, /produk, /dashboard, dll)

├── views/

│   ├── partials/

│   │   ├── footer.ejs        # Potongan EJS Footer

│   │   ├── header.ejs        # Potongan EJS HTML Head & Assets

│   │   └── navbar.ejs        # Potongan EJS Navbar

│   ├── admin-dashboard.ejs   # Halaman Dashboard Admin

│   ├── detail.ejs            # Halaman Detail Produk Dinamis

│   ├── index.ejs             # Halaman Beranda

│   ├── login.ejs             # Halaman Login Admin

│   ├── produk.ejs            # Halaman Katalog Produk

│   └── tanya-ai.ejs          # Halaman Chatbot Tanya AI

├── .gitignore                # Abaikan node_modules dan .env

├── app.js                    # Server utama Express.js & Konfigurasi App

├── package.json              # Dependensi proyek & NPM Scripts (start, dev)

├── package-lock.json         # Lockfile dependensi

└── README.md                 # Dokumentasi lengkap proyek

# 4. ENDPOINT API
### 📑 Daftar Endpoint REST API

| Method | Endpoint | Deskripsi | Hak Akses | Contoh Response JSON |
| :---: | :--- | :--- | :---: | :--- |
| **POST** | `/api/login` | Autentikasi admin & buat sesi | Publik | `{"status": "success", "message": "Login berhasil"}` |
| **POST** | `/api/logout` | Logout & hapus sesi login | Login | `{"status": "success", "message": "Logout berhasil"}` |
| **GET** | `/api/products` | Ambil seluruh data produk | Publik | `{"status": "success", "data": [...]}` |
| **GET** | `/api/products/:id` | Ambil detail 1 produk spesifik | Publik | `{"status": "success", "data": {...}}` |
| **POST** | `/api/products` | Tambah produk sembako baru | Admin (Auth) | `{"status": "success", "message": "Produk ditambahkan", "data": {...}}` |
| **PUT** | `/api/products/:id` | Update harga/stok produk | Admin (Auth) | `{"status": "success", "message": "Produk diperbarui", "data": {...}}` |
| **DELETE** | `/api/products/:id` | Hapus produk dari database | Admin (Auth) | `{"status": "success", "message": "Produk dihapus"}` |
| **POST** | `/api/chat` | Kirim pertanyaan ke AI dummy | Publik | `{"status": "success", "data": {"reply": "..."}}` |

# 5. Cara Instalasi
git clone [link_github_ini]
   
# Inisialisasi package.json (jika belum ada)
npm init -y

# Instal dependensi utama (Production)
npm install express ejs sqlite3 express-session cookie-parser

# Instal dependensi pengembangan (Development)
npm install --save-dev nodemon

# cara menjalankan website 

npm start (mode Production)

npm run dev ( mode develop)

# 6. Screenshot Landing Page

HALAMAN UTAMA/BERANDA
<img width="1917" height="965" alt="Cuplikan layar 2026-08-13 181250" src="https://github.com/user-attachments/assets/cc1c4926-703c-4842-9651-8a7baec24e3a" />

HALAMAN KATALOG
<img width="1919" height="978" alt="Cuplikan layar 2026-08-13 181305" src="https://github.com/user-attachments/assets/957ade37-0ac5-4e65-bc5a-3341d2db299f" />

HALAMAN TANYA AI (DATA MANUAL)
<img width="1915" height="973" alt="Cuplikan layar 2026-08-13 181318" src="https://github.com/user-attachments/assets/890e5004-6ac4-4cc4-a5b6-cf4e6f04da49" />

HALAMAN LOGIN
<img width="1904" height="971" alt="Cuplikan layar 2026-08-13 181332" src="https://github.com/user-attachments/assets/6a64cace-0a12-4966-9be6-998ae054049e" />

HALAMAN DASHBOARD ADMIN
<img width="1915" height="976" alt="Cuplikan layar 2026-08-13 181350" src="https://github.com/user-attachments/assets/033d6488-14b7-4653-81e4-4169db9ba785" />

HALAMAN SEARCH 
<img width="1901" height="957" alt="Cuplikan layar 2026-08-13 181429" src="https://github.com/user-attachments/assets/bff3d45d-7d03-4d6d-bc60-cdd5ba8f7950" />



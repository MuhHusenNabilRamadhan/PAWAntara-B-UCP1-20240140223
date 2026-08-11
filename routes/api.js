const express = require('express');
const router = express.Router();
const productsModel = require('../data/products');
const requireAuth = require('../middleware/auth');

// 1. POST /api/login (Publik)
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin123') {
    req.session.isAdmin = true;
    return res.json({ status: "success", message: "Login berhasil" });
  }
  res.status(401).json({ status: "error", message: "Username atau password salah" });
});

// 2. POST /api/logout (Wajib Login)
router.post('/logout', requireAuth, (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ status: "error", message: "Gagal logout" });
    }
    res.clearCookie('connect.sid');
    res.json({ status: "success", message: "Logout berhasil" });
  });
});

// 3. GET /api/products (Publik)
router.get('/products', async (req, res) => {
  try {
    const products = await productsModel.getAllProducts();
    res.json({ status: "success", data: products });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

// 4. GET /api/products/:id (Publik)
router.get('/products/:id', async (req, res) => {
  try {
    const product = await productsModel.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ status: "error", message: "Produk tidak ditemukan" });
    }
    res.json({ status: "success", data: product });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

// 5. POST /api/products (Wajib Login)
router.post('/products', requireAuth, async (req, res) => {
  try {
    const { name, category, price, stock, image } = req.body;
    if (!name || price === undefined) {
      return res.status(400).json({ status: "error", message: "Nama dan harga wajib diisi" });
    }

    const newProduct = await productsModel.addProduct({
      name,
      category: category || "Umum",
      price: Number(price),
      stock: Number(stock) || 0,
      image: image || "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80"
    });

    res.status(201).json({ status: "success", message: "Produk ditambahkan", data: newProduct });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

// 6. PUT /api/products/:id (Wajib Login)
router.put('/products/:id', requireAuth, async (req, res) => {
  try {
    const { name, category, price, stock, image } = req.body;
    const updatedData = {};
    if (name !== undefined) updatedData.name = name;
    if (category !== undefined) updatedData.category = category;
    if (price !== undefined) updatedData.price = Number(price);
    if (stock !== undefined) updatedData.stock = Number(stock);
    if (image !== undefined) updatedData.image = image;

    const updated = await productsModel.updateProduct(req.params.id, updatedData);
    if (!updated) {
      return res.status(404).json({ status: "error", message: "Produk tidak ditemukan" });
    }
    res.json({ status: "success", message: "Produk diperbarui", data: updated });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

// 7. DELETE /api/products/:id (Wajib Login)
router.delete('/products/:id', requireAuth, async (req, res) => {
  try {
    const deleted = await productsModel.deleteProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ status: "error", message: "Produk tidak ditemukan" });
    }
    res.json({ status: "success", message: "Produk dihapus" });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

// 8. POST /api/chat (Publik - AI Dummy Logic Dinamis)
router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;
    const lower = (message || '').toLowerCase().trim();

    if (!lower) {
      return res.status(400).json({ status: "error", message: "Pesan tidak boleh kosong" });
    }

    const allProducts = await productsModel.getAllProducts();
    let reply = "Maaf, saya tidak mengerti pertanyaan tersebut. Anda bisa menanyakan tentang stok/harga produk (misal: 'harga beras'), 'jam buka', 'alamat', atau 'metode pembayaran'.";

    // Skenario 1: Informasi Toko & Jam Buka
    if (lower.includes('buka') || lower.includes('jam') || lower.includes('operasional')) {
      reply = "Toko Sembako Ariesta buka setiap hari mulai pukul 07.00 hingga 20.00 WIB.";
    } 
    // Skenario 2: Lokasi / Alamat
    else if (lower.includes('lokasi') || lower.includes('alamat') || lower.includes('mana')) {
      reply = "Toko kami berlokasi di Kasihan, Bantul, DI Yogyakarta.";
    } 
    // Skenario 3: Pengiriman / Ongkir
    else if (lower.includes('antar') || lower.includes('kirim') || lower.includes('ongkir')) {
      reply = "Layanan pengiriman/pesan antar tersedia untuk area Kasihan dan sekitarnya. Silakan konfirmasi alamat lengkap Anda.";
    } 
    // Skenario 4: Pembayaran
    else if (lower.includes('bayar') || lower.includes('pembayaran') || lower.includes('qris')) {
      reply = "Kami menerima pembayaran secara Tunai (Cash di toko/COD) serta Transfer Bank / QRIS.";
    }
    // Skenario 5: Pencarian Dinamis dari Koleksi Produk SQLite
    else {
      const matchedProducts = allProducts.filter(p => 
        lower.includes(p.name.toLowerCase()) || 
        lower.includes(p.category.toLowerCase()) ||
        p.name.toLowerCase().split(' ').some(word => word.length > 3 && lower.includes(word))
      );

      if (matchedProducts.length > 0) {
        const productListInfo = matchedProducts.map(p => 
          `• ${p.name} (Kategori: ${p.category}): Rp ${Number(p.price).toLocaleString('id-ID')} | Stok: ${p.stock}`
        ).join('\n');
        
        reply = `Berikut informasi produk yang berkaitan dengan pencarian Anda:\n${productListInfo}`;
      }
    }

    res.json({ status: "success", data: { reply } });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

module.exports = router;
const express = require('express');
const router = express.Router();
const productsModel = require('../data/products');
const requireAuth = require('../middleware/auth');

// 1. Beranda
router.get('/', async (req, res) => {
  try {
    const products = await productsModel.getAllProducts();
    res.render('index', { pageTitle: 'Beranda', products });
  } catch (err) {
    res.status(500).send("Gagal memuat data produk");
  }
});

// 2. Katalog Produk (FR-06 Fitur pencarian & filter)
router.get('/produk', async (req, res) => {
  try {
    let products = await productsModel.getAllProducts();
    const search = req.query.search || '';
    const kategori = req.query.kategori || '';

    if (search) {
      products = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (kategori) {
      products = products.filter(p => p.category.toLowerCase() === kategori.toLowerCase());
    }

    res.render('produk', {
      pageTitle: 'Katalog Produk',
      products,
      search,
      kategori
    });
  } catch (err) {
    res.status(500).send("Gagal memuat katalog produk");
  }
});

// 3. Detail Produk (FR-05 Rute Dinamis)
router.get('/produk/:id', async (req, res) => {
  try {
    const product = await productsModel.getProductById(req.params.id);
    if (!product) {
      return res.status(404).render('404', {
        pageTitle: 'Produk Tidak Ditemukan',
        message: 'Maaf, produk yang Anda cari tidak tersedia.'
      });
    }
    res.render('detail', { pageTitle: product.name, product });
  } catch (err) {
    res.status(500).send("Gagal memuat detail produk");
  }
});

// 4. Tanya AI
router.get('/tanya-ai', (req, res) => {
  res.render('tanya-ai', { pageTitle: 'Tanya AI Sembako' });
});

// 5. Halaman Login Admin (GET)
router.get('/login', (req, res) => {
  if (req.session && req.session.isAdmin) {
    return res.redirect('/admin/dashboard');
  }
  res.render('login', { pageTitle: 'Login Admin', error: null });
});

// 6. Proses Login Admin (POST Web Form)
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin123') {
    req.session.isAdmin = true;
    return req.session.save(() => {
      res.redirect('/admin/dashboard');
    });
  }
  res.render('login', { pageTitle: 'Login Admin', error: 'Username atau password salah!' });
});

// 7. Logout Admin (FR-13 Fitur Logout)
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
});

// 8. Admin Dashboard (Protected - FR-12)
router.get('/admin/dashboard', requireAuth, async (req, res) => {
  try {
    const products = await productsModel.getAllProducts();
    res.render('admin-dashboard', { pageTitle: 'Dashboard Admin', products });
  } catch (err) {
    res.status(500).send("Gagal memuat dashboard admin");
  }
});

module.exports = router;
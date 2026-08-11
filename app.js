const express = require('express');
const session = require('express-session');
const path = require('path');

// Import Middleware Custom
const requestLogger = require('./middleware/logger');

// Import Routes
const webRoutes = require('./routes/web');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Setup View Engine (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 2. Middleware Parsing Request Body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Serve Static Files (CSS, JS, Gambar)
app.use(express.static(path.join(__dirname, 'public')));

// 4. Setup Custom Request Logger Middleware
app.use(requestLogger);

// 5. Setup Express Session (Autentikasi Admin/Kasir)
app.use(
  session({
    secret: 'rahasia-toko-sembako-ariesta-ucp1',
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 2 // Sesi berlaku 2 jam
    }
  })
);

// 6. Register Routing
app.use('/api', apiRoutes); // Endpoint REST API
app.use('/', webRoutes);    // Halaman SSR Web

// 7. Error Handling 404 - Page Not Found (Global Fallback)
app.use((req, res) => {
  res.status(404).render('404', {
    pageTitle: 'Halaman Tidak Ditemukan',
    message: 'Maaf, halaman yang Anda cari tidak tersedia.'
  });
});

// 8. Jalankan Server
app.listen(PORT, () => {
  console.log(`Server Toko Sembako Ariesta berjalan di http://localhost:${PORT}`);
});
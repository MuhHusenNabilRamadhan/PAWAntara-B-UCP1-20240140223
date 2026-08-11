// Middleware untuk memeriksa status login admin
const requireAuth = (req, res, next) => {
  // Mengecek apakah session admin terverifikasi
  if (req.session && req.session.isAdmin) {
    return next();
  }

  // Jika request ditujukan ke endpoint REST API (/api/...) atau mengirim Header Request JSON
  if (req.originalUrl.startsWith('/api') || req.xhr || (req.headers.accept && req.headers.accept.includes('json'))) {
    return res.status(401).json({
      status: "error",
      message: "Unauthorized, silakan login terlebih dahulu"
    });
  }

  // Jika request berasal dari navigasi browser biasa
  res.redirect('/login');
};

module.exports = requireAuth;
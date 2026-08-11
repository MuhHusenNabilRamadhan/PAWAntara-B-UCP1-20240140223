const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Inisialisasi tabel SQLite & insert mock data jika kosong
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price INTEGER NOT NULL,
      stock INTEGER NOT NULL,
      image TEXT
    )
  `);

  db.get("SELECT COUNT(*) AS count FROM products", (err, row) => {
    if (!err && row && row.count === 0) {
      const stmt = db.prepare("INSERT INTO products VALUES (?, ?, ?, ?, ?, ?)");
      stmt.run("PRD001", "Beras Premium Pulen 5kg", "Beras", 68000, 25, "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80");
      stmt.run("PRD002", "Minyak Goreng Sawit 2 Liter", "Minyak Goreng", 34000, 40, "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80");
      stmt.run("PRD003", "Gula Pasir Kristal Putih 1kg", "Gula", 17500, 50, "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&w=600&q=80");
      stmt.finalize();
    }
  });
});

module.exports = {
  getAllProducts: () => {
    return new Promise((resolve, reject) => {
      db.all("SELECT * FROM products", [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows || []);
      });
    });
  },

  getProductById: (id) => {
    return new Promise((resolve, reject) => {
      db.get("SELECT * FROM products WHERE id = ?", [String(id)], (err, row) => {
        if (err) reject(err);
        else resolve(row || null);
      });
    });
  },

  // PERBAIKAN DI SINI: Mencegah duplikasi ID walaupun ada data yang terhapus
  addProduct: (product) => {
    return new Promise((resolve, reject) => {
      // Mengambil ID terakhir untuk menentukan nomor berikutnya secara aman
      db.all("SELECT id FROM products", [], (err, rows) => {
        if (err) return reject(err);

        let maxNum = 0;
        if (rows && rows.length > 0) {
          rows.forEach(r => {
            // Ambil digit angka saja dari format PRD001, PRD002, dst.
            const num = parseInt(r.id.replace(/\D/g, ''), 10);
            if (!isNaN(num) && num > maxNum) {
              maxNum = num;
            }
          });
        }

        // Jika tidak ada nomor yang ditemukan, gunakan timestamp agar selalu unik
        const nextNum = maxNum > 0 ? maxNum + 1 : Date.now();
        const newId = "PRD" + String(nextNum).padStart(3, '0');
        const { name, category, price, stock, image } = product;

        const query = "INSERT INTO products (id, name, category, price, stock, image) VALUES (?, ?, ?, ?, ?, ?)";
        db.run(query, [newId, name, category, price, stock, image], function (err) {
          if (err) reject(err);
          else resolve({ id: newId, ...product });
        });
      });
    });
  },

  updateProduct: (id, updatedData) => {
    return new Promise((resolve, reject) => {
      db.get("SELECT * FROM products WHERE id = ?", [String(id)], (err, current) => {
        if (err || !current) return resolve(null);

        const name = updatedData.name !== undefined ? updatedData.name : current.name;
        const category = updatedData.category !== undefined ? updatedData.category : current.category;
        const price = updatedData.price !== undefined ? updatedData.price : current.price;
        const stock = updatedData.stock !== undefined ? updatedData.stock : current.stock;
        const image = updatedData.image !== undefined ? updatedData.image : current.image;

        const query = "UPDATE products SET name = ?, category = ?, price = ?, stock = ?, image = ? WHERE id = ?";
        db.run(query, [name, category, price, stock, image, String(id)], function (err) {
          if (err) reject(err);
          else resolve({ id, name, category, price, stock, image });
        });
      });
    });
  },

  deleteProduct: (id) => {
    return new Promise((resolve, reject) => {
      db.get("SELECT * FROM products WHERE id = ?", [String(id)], (err, current) => {
        if (err || !current) return resolve(null);

        db.run("DELETE FROM products WHERE id = ?", [String(id)], function (err) {
          if (err) reject(err);
          else resolve(current);
        });
      });
    });
  }
};
// Initial Data / Seed Data
let products = [
  {
    id: 1,
    name: "Beras Premium 5kg",
    category: "Beras",
    price: 68000,
    stock: 25,
    description: "Beras putih kualitas premium, pulen dan harum.",
    image: "https://via.placeholder.com/300x200?text=Beras+5kg"
  },
  {
    id: 2,
    name: "Minyak Goreng 2 Liters",
    category: "Minyak Goreng",
    price: 34000,
    stock: 40,
    description: "Minyak goreng kelapa sawit jernih dan hemat.",
    image: "https://via.placeholder.com/300x200?text=Minyak+Goreng+2L"
  },
  {
    id: 3,
    name: "Gula Pasir 1kg",
    category: "Gula",
    price: 17500,
    stock: 50,
    description: "Gula murni kristal manis alami.",
    image: "https://via.placeholder.com/300x200?text=Gula+Pasir+1kg"
  },
  {
    id: 4,
    name: "Telur Ayam Negeri 1kg",
    category: "Telur",
    price: 28000,
    stock: 30,
    description: "Telur ayam segar langsung dari peternakan.",
    image: "https://via.placeholder.com/300x200?text=Telur+Ayam+1kg"
  },
  {
    id: 5,
    name: "Tepung Terigu 1kg",
    category: "Tepung",
    price: 12000,
    stock: 20,
    description: "Tepung terigu serbaguna untuk aneka olahan kue dan gorengan.",
    image: "https://via.placeholder.com/300x200?text=Tepung+Terigu+1kg"
  },
  {
    id: 6,
    name: "Garam Dapur 500g",
    category: "Bumbu",
    price: 5000,
    stock: 60,
    description: "Garam beryodium untuk kelezatan masakan keluarga.",
    image: "https://via.placeholder.com/300x200?text=Garam+500g"
  }
];

// Variable tracker untuk Auto-Increment ID
let nextId = 7;

// Helper Functions untuk mempermudah dipakai di Routes / REST API
module.exports = {
  // Ambil semua produk (dengan opsional filter pencarian / kategori)
  getAllProducts: (query = {}) => {
    let result = [...products];

    // Filter berdasarkan kategori
    if (query.kategori) {
      result = result.filter(p => 
        p.category.toLowerCase() === query.kategori.toLowerCase()
      );
    }

    // Filter berdasarkan kata kunci nama produk (search)
    if (query.search) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(query.search.toLowerCase())
      );
    }

    return result;
  },

  // Ambil detail 1 produk berdasarkan ID
  getProductById: (id) => {
    return products.find(p => p.id === parseInt(id));
  },

  // Tambah produk baru
  createProduct: (data) => {
    const newProduct = {
      id: nextId++,
      name: data.name,
      category: data.category || "Umum",
      price: parseInt(data.price),
      stock: parseInt(data.stock),
      description: data.description || "",
      image: data.image || "https://via.placeholder.com/300x200?text=Sembako"
    };
    products.push(newProduct);
    return newProduct;
  },

  // Update produk berdasarkan ID
  updateProduct: (id, data) => {
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index === -1) return null;

    products[index] = {
      ...products[index],
      name: data.name !== undefined ? data.name : products[index].name,
      category: data.category !== undefined ? data.category : products[index].category,
      price: data.price !== undefined ? parseInt(data.price) : products[index].price,
      stock: data.stock !== undefined ? parseInt(data.stock) : products[index].stock,
      description: data.description !== undefined ? data.description : products[index].description,
      image: data.image !== undefined ? data.image : products[index].image
    };

    return products[index];
  },

  // Hapus produk berdasarkan ID
  deleteProduct: (id) => {
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index === -1) return false;

    products.splice(index, 1);
    return true;
  }
};
document.addEventListener('DOMContentLoaded', () => {
  // Penanganan Fleksibel ID Form (mencakup 'product-form' atau 'form-product')
  const productForm = document.getElementById('product-form') || document.getElementById('form-product');
  const logoutBtn = document.getElementById('logout-btn');

  // 1. Event Listener: Logout Admin (SweetAlert2)
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      try {
        const res = await fetch('/api/logout', { method: 'POST' });
        const data = await res.json();
        
        if (data.status === 'success') {
          Swal.fire({
            icon: 'success',
            title: 'Berhasil Logout',
            text: 'Anda akan dialihkan ke halaman login.',
            timer: 1500,
            showConfirmButton: false
          }).then(() => {
            window.location.href = '/login';
          });
        } else {
          throw new Error(data.message || 'Gagal logout');
        }
      } catch (err) {
        Swal.fire({
          icon: 'error',
          title: 'Gagal',
          text: err.message || 'Gagal melakukan logout, terjadi kesalahan jaringan.',
          confirmButtonColor: '#4F46E5'
        });
      }
    });
  }

  // 2. Event Listener: Submit Form (Tambah/Update Produk)
  if (productForm) {
    productForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const id = document.getElementById('product-id')?.value || '';
      const name = document.getElementById('product-name')?.value.trim();
      const category = document.getElementById('product-category')?.value;
      const price = document.getElementById('product-price')?.value;
      const stock = document.getElementById('product-stock')?.value;
      const image = document.getElementById('product-image')?.value.trim();

      // Validasi Input Lengkap & Ketat
      if (!name || !category || price === '' || stock === '') {
        Swal.fire({
          icon: 'error',
          title: 'Gagal',
          text: 'Semua field wajib diisi!',
          confirmButtonColor: '#4F46E5'
        });
        return;
      }

      if (Number(price) < 0 || Number(stock) < 0) {
        Swal.fire({
          icon: 'error',
          title: 'Gagal',
          text: 'Harga dan Stok tidak boleh bernilai negatif!',
          confirmButtonColor: '#4F46E5'
        });
        return;
      }

      const payload = { 
        name, 
        category, 
        price: Number(price), 
        stock: Number(stock), 
        image: image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80'
      };
      
      const isEdit = Boolean(id);
      const url = isEdit ? `/api/products/${id}` : '/api/products';
      const method = isEdit ? 'PUT' : 'POST';

      try {
        const response = await fetch(url, {
          method: method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok && result.status === 'success') {
          resetForm(); // Auto-reset form setelah simpan
          Swal.fire({
            icon: 'success',
            title: 'Berhasil!',
            text: result.message || (isEdit ? 'Data berhasil diperbarui' : 'Produk berhasil ditambahkan'),
            confirmButtonColor: '#10B981'
          }).then(() => {
            window.location.reload();
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Gagal',
            text: result.message || 'Terjadi kesalahan saat menyimpan data.',
            confirmButtonColor: '#4F46E5'
          });
        }
      } catch (error) {
        console.error('Error:', error);
        Swal.fire({
          icon: 'error',
          title: 'Gagal',
          text: 'Terjadi kesalahan sistem / koneksi.',
          confirmButtonColor: '#4F46E5'
        });
      }
    });
  }
});

// 3. Fungsi Global: Isi Form untuk Edit Produk
function editProduct(id, name, category, price, stock, image) {
  const inputId = document.getElementById('product-id');
  const inputName = document.getElementById('product-name');
  const inputCategory = document.getElementById('product-category');
  const inputPrice = document.getElementById('product-price');
  const inputStock = document.getElementById('product-stock');
  const inputImage = document.getElementById('product-image');

  if (inputId) inputId.value = id;
  if (inputName) inputName.value = name;
  if (inputCategory) inputCategory.value = category;
  if (inputPrice) inputPrice.value = price;
  if (inputStock) inputStock.value = stock;
  if (inputImage) inputImage.value = image;

  // Ubah Tampilan Form ke Mode Edit
  const formTitle = document.getElementById('form-title');
  const btnSubmit = document.getElementById('btn-submit');
  
  if (formTitle) formTitle.innerText = 'Edit / Update Produk (ID: ' + id + ')';
  if (btnSubmit) {
    btnSubmit.innerText = 'Update Produk';
    btnSubmit.classList.remove('bg-orange-500', 'hover:bg-orange-600');
    btnSubmit.classList.add('bg-amber-500', 'hover:bg-amber-600');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 4. Fungsi Global: Reset Form
function resetForm() {
  const productForm = document.getElementById('product-form') || document.getElementById('form-product');
  const inputId = document.getElementById('product-id');

  if (inputId) inputId.value = '';
  if (productForm) productForm.reset();

  const formTitle = document.getElementById('form-title');
  const btnSubmit = document.getElementById('btn-submit');

  if (formTitle) formTitle.innerText = 'Tambah / Update Produk';
  if (btnSubmit) {
    btnSubmit.innerText = 'Simpan Perubahan';
    btnSubmit.classList.remove('bg-amber-500', 'hover:bg-amber-600');
    btnSubmit.classList.add('bg-orange-500', 'hover:bg-orange-600');
  }
}

// 5. Fungsi Global: Hapus Produk
async function deleteProduct(id) {
  const result = await Swal.fire({
    title: 'Apakah Anda yakin?',
    text: 'Data produk ini akan dihapus permanen dari database!',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#EF4444',
    cancelButtonColor: '#6B7280',
    confirmButtonText: 'Ya, Hapus!',
    cancelButtonText: 'Batal'
  });

  if (result.isConfirmed) {
    try {
      const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      const data = await response.json();

      if (response.ok && data.status === 'success') {
        Swal.fire({
          icon: 'success',
          title: 'Terhapus!',
          text: data.message || 'Produk berhasil dihapus.',
          confirmButtonColor: '#10B981'
        }).then(() => {
          window.location.reload();
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Gagal',
          text: data.message || 'Gagal menghapus produk.',
          confirmButtonColor: '#4F46E5'
        });
      }
    } catch (error) {
      console.error('Error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Gagal',
        text: 'Terjadi kesalahan sistem.',
        confirmButtonColor: '#4F46E5'
      });
    }
  }
}
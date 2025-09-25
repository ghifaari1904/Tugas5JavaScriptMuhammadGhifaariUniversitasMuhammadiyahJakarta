// Data Produk Awal
let produkList = [
  { id: 1, nama: "Laptop", harga: 12000000 },
  { id: 2, nama: "Smartphone", harga: 5000000 },
  { id: 3, nama: "Headphone", harga: 750000 },
  { id: 4, nama: "Keyboard", harga: 450000 },
  { id: 5, nama: "Mouse", harga: 250000 }
];

let keranjang = [];

// Render produk ke UI
function renderProduk() {
  const list = document.getElementById("productList");
  list.innerHTML = "";

  produkList.forEach(({ id, nama, harga }) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="product-info">
        <input type="checkbox" class="select-checkbox" data-id="${id}">
        <span class="product-name">${nama}</span> - 
        <span class="product-price">Rp ${harga.toLocaleString()}</span>
      </div>
      <button class="delete-btn" data-id="${id}">Hapus</button>
    `;
    list.appendChild(li);
  });

  // Event listener hapus
  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.id);
      hapusProduk(id);
    });
  });

  // Event listener ceklis
  document.querySelectorAll(".select-checkbox").forEach(chk => {
    chk.addEventListener("change", (e) => {
      const id = parseInt(e.target.dataset.id);
      if (e.target.checked) {
        const produk = produkList.find(p => p.id === id);
        keranjang.push(produk);
      } else {
        keranjang = keranjang.filter(item => item.id !== id);
      }
      renderKeranjang();
    });
  });
}

// Tambah produk
function tambahProduk(id, nama, harga) {
  const produkBaru = { id, nama, harga };
  produkList = [...produkList, produkBaru]; // spread operator
  renderProduk();
}

// Hapus produk
function hapusProduk(id) {
  produkList = produkList.filter(p => p.id !== id);
  keranjang = keranjang.filter(item => item.id !== id);
  renderProduk();
  renderKeranjang();
}

// Render keranjang
function renderKeranjang() {
  const checkoutList = document.getElementById("checkoutList");
  const totalHarga = document.getElementById("totalHarga");
  checkoutList.innerHTML = "";

  keranjang.forEach(({ nama, harga }) => {
    const li = document.createElement("li");
    li.textContent = `${nama} - Rp ${harga.toLocaleString()}`;
    checkoutList.appendChild(li);
  });

  const total = keranjang.reduce((acc, item) => acc + item.harga, 0);
  totalHarga.textContent = total.toLocaleString();
}

// Event listener tombol tambah
document.getElementById("addBtn").addEventListener("click", () => {
  const nama = document.getElementById("namaProduk").value.trim();
  const harga = parseInt(document.getElementById("hargaProduk").value);

  if (!nama || isNaN(harga) || harga <= 0) {
    alert("Isi nama dan harga produk dengan benar!");
    return;
  }

  const idBaru = produkList.length ? produkList[produkList.length - 1].id + 1 : 1;
  tambahProduk(idBaru, nama, harga);

  document.getElementById("namaProduk").value = "";
  document.getElementById("hargaProduk").value = "";
});

// Event listener tombol tampilkan
document.getElementById("showBtn").addEventListener("click", renderProduk);

// Event listener tombol checkout
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (keranjang.length === 0) {
    alert("Keranjang kosong, silakan pilih produk terlebih dahulu!");
    return;
  }
  alert("Checkout berhasil!\nTerima kasih telah berbelanja (:");
  keranjang = [];
  renderKeranjang();
  document.querySelectorAll(".select-checkbox").forEach(chk => chk.checked = false);
});

// Render awal
renderProduk();

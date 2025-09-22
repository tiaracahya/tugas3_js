// Data awal
let produk = [
    { id: 1, nama: "Laptop", harga: 7000000, stok: 5 },
    { id: 2, nama: "Mouse", harga: 150000, stok: 20 },
    { id: 3, nama: "Keyboard", harga: 300000, stok: 15 }
  ];
  
  let pelanggan = [];
  let pesanan = [];
  
  let produkEditId = null;
  let pelangganEditId = null;
  
  // === Navigasi antar halaman ===
  function showSection(id) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(id).classList.add("active");
  
    if (id === "produk") tampilkanProduk();
    if (id === "pelanggan") tampilkanPelanggan();
    if (id === "checkout") tampilkanPilihan();
  }
  
  // === PRODUK ===
  function tampilkanProduk() {
    let list = document.getElementById("produk-list");
    list.innerHTML = "";
    produk.forEach(p => {
      list.innerHTML += `
        <div class="produk-card">
          <h3>${p.nama}</h3>
          <p>Harga: Rp${p.harga.toLocaleString()}</p>
          <p>Stok: ${p.stok}</p>
          <button onclick="editProduk(${p.id})">Edit</button>
          <button onclick="hapusProduk(${p.id})">Hapus</button>
        </div>
      `;
    });
  }
  
  function simpanProduk(e) {
    e.preventDefault();
    let nama = document.getElementById("namaProduk").value;
    let harga = parseInt(document.getElementById("hargaProduk").value);
    let stok = parseInt(document.getElementById("stokProduk").value);
  
    if (produkEditId) {
      let p = produk.find(p => p.id === produkEditId);
      p.nama = nama;
      p.harga = harga;
      p.stok = stok;
      produkEditId = null;
    } else {
      let idBaru = produk.length ? produk[produk.length - 1].id + 1 : 1;
      produk.push({ id: idBaru, nama, harga, stok });
    }
  
    e.target.reset();
    tampilkanProduk();
  }
  
  function editProduk(id) {
    let p = produk.find(p => p.id === id);
    document.getElementById("namaProduk").value = p.nama;
    document.getElementById("hargaProduk").value = p.harga;
    document.getElementById("stokProduk").value = p.stok;
    produkEditId = id;
  }
  
  function hapusProduk(id) {
    produk = produk.filter(p => p.id !== id);
    tampilkanProduk();
  }
  
  // === PELANGGAN ===
  function tampilkanPelanggan() {
    let list = document.getElementById("pelanggan-list");
    list.innerHTML = "";
    pelanggan.forEach(p => {
      list.innerHTML += `
        <tr>
          <td>${p.id}</td>
          <td>${p.nama}</td>
          <td>${p.email}</td>
          <td>${p.hp}</td>
          <td>${p.alamat}</td>
          <td>
            <button onclick="editPelanggan(${p.id})">Edit</button>
            <button onclick="hapusPelanggan(${p.id})">Hapus</button>
          </td>
        </tr>
      `;
    });
  }
  
  function simpanPelanggan(e) {
    e.preventDefault();
    let nama = document.getElementById("namaPelanggan").value;
    let email = document.getElementById("emailPelanggan").value;
    let hp = document.getElementById("hpPelanggan").value;
    let alamat = document.getElementById("alamatPelanggan").value;
  
    if (pelangganEditId) {
      let p = pelanggan.find(p => p.id === pelangganEditId);
      p.nama = nama;
      p.email = email;
      p.hp = hp;
      p.alamat = alamat;
      pelangganEditId = null;
    } else {
      let idBaru = pelanggan.length ? pelanggan[pelanggan.length - 1].id + 1 : 1;
      pelanggan.push({ id: idBaru, nama, email, hp, alamat });
    }
  
    e.target.reset();
    tampilkanPelanggan();
  }
  
  function editPelanggan(id) {
    let p = pelanggan.find(p => p.id === id);
    document.getElementById("namaPelanggan").value = p.nama;
    document.getElementById("emailPelanggan").value = p.email;
    document.getElementById("hpPelanggan").value = p.hp;
    document.getElementById("alamatPelanggan").value = p.alamat;
    pelangganEditId = id;
  }
  
  function hapusPelanggan(id) {
    pelanggan = pelanggan.filter(p => p.id !== id);
    tampilkanPelanggan();
  }
  
  // === CHECKOUT ===
  function tampilkanPilihan() {
    let pilihPelanggan = document.getElementById("pilihPelanggan");
    let pilihProduk = document.getElementById("pilihProduk");
  
    pilihPelanggan.innerHTML = "<option value=''>--Pilih Pelanggan--</option>";
    pilihProduk.innerHTML = "<option value=''>--Pilih Produk--</option>";
  
    pelanggan.forEach(p => {
      pilihPelanggan.innerHTML += `<option value="${p.id}">${p.nama}</option>`;
    });
  
    produk.forEach(p => {
      pilihProduk.innerHTML += `<option value="${p.id}">${p.nama} (Stok: ${p.stok})</option>`;
    });
  
    tampilkanPesanan();
  }
  
  function prosesCheckout(e) {
    e.preventDefault();
    let idPelanggan = parseInt(document.getElementById("pilihPelanggan").value);
    let idProduk = parseInt(document.getElementById("pilihProduk").value);
    let jumlah = parseInt(document.getElementById("jumlahBeli").value);
  
    let plg = pelanggan.find(p => p.id === idPelanggan);
    let prd = produk.find(p => p.id === idProduk);
  
    if (!plg || !prd) {
      alert("Pelanggan/Produk tidak valid!");
      return;
    }
  
    if (prd.stok < jumlah) {
      alert("Stok tidak cukup!");
      return;
    }
  
    prd.stok -= jumlah;
    let total = prd.harga * jumlah;
    let tanggal = new Date().toLocaleDateString();
  
    pesanan.push({ pelanggan: plg.nama, produk: prd.nama, jumlah, total, tanggal });
  
    e.target.reset();
    tampilkanPesanan();
    tampilkanPilihan();
  }
  
  function tampilkanPesanan() {
    let list = document.getElementById("pesanan-list");
    let totalSemua = 0;
    list.innerHTML = "";
    pesanan.forEach(p => {
      totalSemua += p.total;
      list.innerHTML += `
        <tr>
          <td>${p.pelanggan}</td>
          <td>${p.produk}</td>
          <td>${p.jumlah}</td>
          <td>Rp${p.total.toLocaleString()}</td>
          <td>${p.tanggal}</td>
        </tr>
      `;
    });
    document.getElementById("totalBayar").textContent = "Total Bayar: Rp " + totalSemua.toLocaleString();
  }
  
  function cetakStruk() {
    let struk = "=== STRUK BELANJA BYLASHOP ===\n";
    pesanan.forEach(p => {
      struk += `${p.pelanggan} - ${p.jumlah} ${p.produk} = Rp${p.total.toLocaleString()} (${p.tanggal})\n`;
    });
    struk += document.getElementById("totalBayar").textContent;
    let win = window.open("", "Struk");
    win.document.write("<pre>" + struk + "</pre>");
    win.print();
  }
  
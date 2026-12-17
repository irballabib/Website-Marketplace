# Bale Store — Praktikum Minggu 14: Integrasi & Bootstrap 5

Jalankan dari folder `demo-minggu14/`:

```bash
python3 -m http.server 8014
# buka http://localhost:8014
```

## Yang perlu diamati

1. `index.html` — struktur semantik, `<template>`, dan daftar statik di dalam HTML.
2. `vendor/bootstrap.min.css` — Bootstrap 5.3.3 lokal (offline).
3. `vendor/bootstrap.bundle.min.js` — komponen Collapse/Alert yang memerlukan JavaScript.
4. `js/app.js` — titik masuk modul ES6; tidak ada variabel global.
5. `js/ui.js` — render kartu dengan `textContent` dan `classList`, bukan `innerHTML`.
6. `data/produk.json` — sumber data yang sama dipakai dua halaman.
7. `jquery-legacy.html` — implementasi yang sama dengan gaya jQuery lama.

## Uji singkat

| Aksi | Yang harus muncul |
|---|---|
| Muat halaman | 6 kartu celana cutbray, status success, daftar statik tersembunyi |
| Klik “Lihat detail” | Nama dan harga produk muncul di `#detail-produk` |
| Klik “Uji data kosong” | Pesan “Belum ada produk” dan daftar statik tampil kembali |
| Klik “Petunjuk integrasi” | Panel collapse terbuka tanpa listener JavaScript tambahan |
| Buka `jquery-legacy.html` | 6 kartu dimuat via `$.getJSON`, Console menampilkan versi jQuery |

Matikan JavaScript di browser: daftar statik pada `index.html` tetap terbaca —
itulah progressive enhancement.

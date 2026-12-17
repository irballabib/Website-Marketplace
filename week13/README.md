# Bale Store — Celana Cutbray (Praktikum Minggu 13)

Toko celana cutbray (celana berpotongan lebar dari lutut ke bawah) yang dibangun
untuk Praktikum Pemrograman Web I, Sub-CPMK06.1.2: ES6, modul, Fetch, dan empat
state antarmuka. Semua JavaScript memakai **ES Modules**, sehingga halaman
**wajib** dijalankan lewat server lokal (bukan `file://`).

## Menjalankan

```bash
cd week13
python3 -m http.server 8013
# buka http://localhost:8013
```

Alternatif: ekstensi **Live Server** di VS Code.

## Struktur

```
week13/
├── index.html
├── css/style.css
├── js/
│   ├── utils.js        formatRupiah(), formatPesan(), el()
│   ├── api.js          ambilJSON(): fetch + cek respons.ok + tipe JSON
│   ├── galeri.js       render kartu + empat state + tombol "Coba lagi"
│   ├── form.js         validasi form kontak
│   ├── newsletter.js   checkbox buletin
│   └── app.js          titik masuk
├── data/
│   ├── produk.json         6 produk cutbray
│   └── produk-kosong.json  [] untuk uji state empty
└── img/                ilustrasi SVG celana cutbray
```

## Fitur ES6 dan lokasinya

| Fitur | Berkas |
|---|---|
| `const` / `let` | seluruh modul (`const` default; `let` tidak diperlukan) |
| Arrow function | `app.js` (listener), `form.js` (`aturan`, `.map`, `.filter`) |
| Template literal | `galeri.js` (`aturStatus`, pesan sukses/galat), `utils.js` (`formatPesan`) |
| Destructuring | `galeri.js` → `kartuProduk({ nama, kategori, harga, gambar })`, `utils.js` → `formatPesan({ nama, kategori, pesan })` |
| Spread | `api.js` → `{ cache: "no-store", ...opsi }`, `galeri.js` → `replaceChildren(...data.map(...))` |
| Default parameter, `??` | `galeri.js` → `muatGaleri(url = ...)`, `KELAS_STATUS[state] ?? ...` |

## Skenario uji empat state

| State | Cara memicu | Yang harus terlihat |
|---|---|---|
| loading | klik **Muat ulang** (untuk memperlambat: DevTools → Network → Slow 3G) | "Memuat produk…" dengan `aria-busy="true"` |
| empty | klik **Uji data kosong** | "Belum ada produk…" tanpa kartu |
| success | pemuatan normal | 6 kartu + "6 produk berhasil dimuat." |
| error | klik **Uji error 404** | pesan merah "HTTP 404 Not Found" + tombol **Coba lagi** (`role="alert"`) |

## Aksesibilitas

- Elemen status memakai `role="status"` + `aria-live="polite"`; saat error berganti menjadi `role="alert"` + `aria-live="assertive"`.
- `aria-busy` dinyalakan saat memuat dan dimatikan di blok `finally`.
- Gambar produk dibungkus `<button>` sehingga dapat difokus dan diaktifkan dengan Tab + Enter.

## Bukti praktikum

1. Screenshot keempat state.
2. Cuplikan Console yang menampilkan `GET .../data/tidak-ada.json 404 (Not Found)`.
3. Tautan/commit repository proyek.

## Mengganti dengan foto asli

Gambar produk berada di `img/` dan dapat memiliki rasio sumber yang berbeda.
Galeri menampilkan semuanya dalam bingkai 4:5 dengan pemotongan `cover`. Untuk foto
asli: simpan foto JPG/WebP ke `img/`, lalu ubah field `gambar` di
`data/produk.json`, misalnya `"img/cutbray-indigo.webp"`. Nama file harus sama persis,
termasuk huruf besar-kecil (contohnya `img/Washed.svg`).
Tidak ada kode JavaScript yang perlu diubah.

Catatan: nama produk dan harga adalah data contoh; ubah di `data/produk.json`.

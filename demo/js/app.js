// js/app.js — titik masuk integrasi (tanpa variabel global)
import { ambilJSON } from "./api.js";
import {
  aturStatus, bersihkanGrid, kartuProduk, sembunyikanDaftarStatik,
} from "./ui.js";

const status = document.querySelector("#status-galeri");
const detail = document.querySelector("#detail-produk");
const grid = document.querySelector("#grid-produk");
const template = document.querySelector("#tpl-kartu");
const daftarStatik = document.querySelector("#daftar-statik");

function tampilkanDetail(produk) {
  detail.textContent = `${produk.nama} — Mulai Rp${produk.harga.toLocaleString("id-ID")} · ${produk.warna ?? produk.kategori}`;
  detail.dataset.state = "pilih";
}

export async function muatGaleri(url = "data/produk.json") {
  aturStatus(status, "Memuat produk…", "loading");
  grid.setAttribute("aria-busy", "true");

  try {
    const data = await ambilJSON(url);
    bersihkanGrid(grid);

    if (!Array.isArray(data) || data.length === 0) {
      aturStatus(status, "Belum ada produk untuk ditampilkan.", "empty");
      daftarStatik.classList.remove("d-none");
      return;
    }

    sembunyikanDaftarStatik(daftarStatik);
    const frag = document.createDocumentFragment();
    data.forEach((produk) => frag.appendChild(kartuProduk(produk, template, tampilkanDetail)));
    grid.appendChild(frag);
    aturStatus(status, `${data.length} produk berhasil dimuat.`, "success");
  } catch (galat) {
    bersihkanGrid(grid);
    aturStatus(status, `Gagal memuat data: ${galat.message}. Periksa koneksi lalu coba lagi.`, "error");
  } finally {
    grid.removeAttribute("aria-busy");
  }
}

document.querySelector("#btn-muat").addEventListener("click", () => muatGaleri());
document.querySelector("#btn-kosong").addEventListener("click", () => muatGaleri("data/produk-kosong.json"));

// Muat awal saat halaman siap
muatGaleri();

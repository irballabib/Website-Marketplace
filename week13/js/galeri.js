// js/galeri.js — render galeri + empat state antarmuka
import { ambilJSON } from "./api.js";
import { formatRupiah, el } from "./utils.js";

const grid = document.querySelector("#grid-produk");
const statusBox = document.querySelector("#status-galeri");
const namaTerpilih = document.querySelector("#nama-terpilih");

const KELAS_STATUS = {
  loading: "status status--loading",
  empty: "status status--empty",
  success: "status status--success",
  error: "status status--error",
};

// Satu pintu untuk semua state: teks, kelas, data-state, dan atribut ARIA.
function aturStatus(pesan, state, aksi) {
  const genting = state === "error";
  statusBox.className = KELAS_STATUS[state] ?? "status";
  statusBox.textContent = pesan;
  statusBox.dataset.state = state;
  statusBox.setAttribute("role", genting ? "alert" : "status");
  statusBox.setAttribute("aria-live", genting ? "assertive" : "polite");
  if (aksi) statusBox.append(" ", aksi);
}

function kartuProduk({ nama, kategori, harga, gambar }) {
  const kartu = el("article", "kartu");
  const tombol = el("button", "kartu__tombol");
  const foto = el("img", "kartu__gambar");
  foto.src = gambar;
  foto.alt = `Foto produk ${nama}`;
  foto.width = 320;
  foto.height = 400;
  tombol.type = "button";
  tombol.append(foto);

  tombol.addEventListener("click", () => {
    namaTerpilih.textContent = `Produk dipilih: ${nama}`;
    document
      .querySelectorAll(".kartu--aktif")
      .forEach((lain) => lain.classList.remove("kartu--aktif"));
    kartu.classList.add("kartu--aktif");
  });
  kartu.addEventListener("mouseenter", () => kartu.classList.add("kartu--sorot"));
  kartu.addEventListener("mouseleave", () => kartu.classList.remove("kartu--sorot"));

  kartu.append(
    tombol,
    el("h3", "kartu__judul", nama),
    el("p", "kartu__kategori", kategori),
    el("p", "kartu__harga", formatRupiah(harga))
  );
  return kartu;
}

export async function muatGaleri(url = "data/produk.json") {
  aturStatus("Memuat produk…", "loading");
  statusBox.setAttribute("aria-busy", "true");
  grid.replaceChildren();

  try {
    const data = await ambilJSON(url);
    if (!Array.isArray(data) || data.length === 0) {
      aturStatus("Belum ada produk untuk ditampilkan. Coba lagi nanti.", "empty");
      return;
    }
    grid.replaceChildren(...data.map(kartuProduk));
    aturStatus(`${data.length} produk berhasil dimuat.`, "success");
  } catch (galat) {
    const ulang = el("button", "status__ulang", "Coba lagi");
    ulang.type = "button";
    ulang.addEventListener("click", () => muatGaleri());
    aturStatus(`Gagal memuat data: ${galat.message}. Periksa koneksi lalu coba lagi.`, "error", ulang);
  } finally {
    statusBox.setAttribute("aria-busy", "false");
  }
}

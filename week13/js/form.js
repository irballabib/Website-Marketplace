// js/form.js — validasi dan pengiriman form kontak
import { formatPesan } from "./utils.js";

const form = document.querySelector("#form-kontak");
const statusForm = document.querySelector("#status-form");

const aturan = {
  nama: (nilai) => nilai.trim().length >= 3 || "Nama minimal 3 karakter.",
  kategori: (nilai) => nilai !== "" || "Pilih salah satu kategori.",
  pesan: (nilai) => nilai.trim().length >= 10 || "Pesan minimal 10 karakter.",
  setuju: (nilai) => nilai === true || "Centang persetujuan sebelum mengirim.",
};

function tampilkanPesan(teks, tipe) {
  statusForm.textContent = teks;
  statusForm.className = `status status--${tipe}`;
  statusForm.dataset.state = tipe;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = {
    nama: form.nama.value,
    kategori: form.kategori.value,
    pesan: form.pesan.value,
    setuju: form.setuju.checked,
  };

  const galat = Object.entries(aturan)
    .map(([kunci, cek]) => cek(data[kunci]))
    .filter((hasil) => hasil !== true);

  if (galat.length > 0) {
    tampilkanPesan(galat.join(" "), "error");
    return;
  }
  tampilkanPesan(formatPesan(data), "success");
  form.reset();
});

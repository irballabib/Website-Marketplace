// js/utils.js — utilitas lintas modul (named export)
export function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

export function formatPesan({ nama, kategori, pesan }) {
  return `Halo, saya ${nama} ingin menyampaikan pesan mengenai ${kategori}: ${pesan}`;
}

export function el(tag, className, teks = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (teks) node.textContent = teks;
  return node;
}

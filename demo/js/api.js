// js/api.js — pembungkus Fetch (dipakai ulang dari minggu 13)
export async function ambilJSON(url, opsi = {}) {
  const respons = await fetch(url, { cache: "no-store", ...opsi });
  if (!respons.ok) {
    throw new Error(`HTTP ${respons.status} ${respons.statusText}`.trim());
  }
  const tipe = respons.headers.get("content-type") || "";
  if (!tipe.includes("application/json")) {
    throw new Error("Respons bukan JSON — periksa path atau berkas");
  }
  return respons.json();
}

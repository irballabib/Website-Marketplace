// js/app.js — titik masuk (entry point) aplikasi
import { muatGaleri } from "./galeri.js";

const tombolMuat = document.querySelector("#btn-muat");
const tombolKosong = document.querySelector("#btn-kosong");
const tombolError = document.querySelector("#btn-error");

tombolMuat.addEventListener("click", () => muatGaleri());
tombolKosong.addEventListener("click", () => muatGaleri("data/produk-kosong.json"));
tombolError.addEventListener("click", () => muatGaleri("data/tidak-ada.json"));

// Muat data saat halaman pertama kali dibuka
muatGaleri();

/* Gaya jQuery legacy — sengaja tidak memakai modul ES6. */
$(function () {
  console.log("jQuery versi:", $.fn.jquery);

  function muatLegacy() {
    $("#status-legacy")
      .removeClass()
      .addClass("status alert alert-info")
      .text("Memuat produk…");

    $.getJSON("data/produk.json")
      .done(function (data) {
        var $grid = $("#grid-legacy").empty();
        $.each(data, function (_i, p) {
          var $kartu = $(
            '<div class="col-md-6 col-xl-4"><article class="card h-100 shadow-sm legacy"><div class="produk-fallback"></div></article></div>'
          );
          $kartu.find(".produk-fallback").text(p.nama.charAt(0));
          $kartu.find(".legacy")
            .append($("<h3>").addClass("h5 card-title").text(p.nama))
            .append($("<p>").addClass("card-text small").text("Mulai Rp" + p.harga.toLocaleString("id-ID") + " · " + p.warna))
            .append($("<span>").addClass("badge text-bg-secondary").text(p.kategori));
          $grid.append($kartu);
        });
        $("#status-legacy")
          .removeClass()
          .addClass("status alert alert-success")
          .text(data.length + " produk berhasil dimuat (jQuery).");
      })
      .fail(function () {
        $("#status-legacy")
          .removeClass()
          .addClass("status alert alert-danger")
          .text("Gagal memuat data dengan jQuery.");
      });
  }

  $("#btn-muat-legacy").on("click", muatLegacy);
  $("#btn-klasik").on("click", function () {
    $(".legacy").addClass("border-primary").toggleClass("shadow");
  });

  muatLegacy();
});

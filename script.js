// FILTER PRODUK + TESTIMONI
function filterProduk(kategori) {
  const produk = document.querySelectorAll(".card");
  const testi = document.querySelectorAll(".testi-container img");

  produk.forEach(item => {
    const kat = item.getAttribute("data-kategori");

    if (kategori === "all" || kat === kategori) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });

  // TESTIMONI IKUT FILTER
  testi.forEach((img, index) => {
    if (kategori === "all") {
      img.style.display = "block";
    } 
    else if (kategori === "hobi") {
      img.style.display = index < 2 ? "block" : "none";
    } 
    else if (kategori === "lifestyle") {
      img.style.display = index >= 2 ? "block" : "none";
    }
  });

  // TUTUP DROPDOWN SETELAH KLIK
  document.getElementById("dropdownMenu").classList.remove("show");
}


// TOGGLE DROPDOWN
function toggleDropdown() {
  document.getElementById("dropdownMenu").classList.toggle("show");
}


// KLIK LUAR = TUTUP DROPDOWN
window.onclick = function(e) {
  if (!e.target.matches('.dropbtn')) {
    let menu = document.getElementById("dropdownMenu");
    if (menu.classList.contains('show')) {
      menu.classList.remove('show');
    }
  }
};
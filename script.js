// ============================================================
//  script.js — Portofolio Tejo Cahyo Kuncoro
//  Modul 10: JavaScript HTML DOM
// ============================================================


// 1. Ganti Foto Profil
function gantiPhoto(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('profilePhoto').src = e.target.result;
    };
    reader.readAsDataURL(file);
}


// 2. Kirim Data Form — JavaScript HTML DOM (Modul 10)
function kirimData() {
    // Ambil nilai dari setiap elemen menggunakan HTML DOM
    var name      = document.getElementById("nama").value;
    var nim       = document.getElementById("nim").value;
    var peminatan = document.querySelector("input[name=peminatan]:checked");
    var alamat    = document.getElementById("alamat").value;
    var angkatan  = document.getElementById("angkatan").value;  // select dropdown
    var tanggal   = document.getElementById("tanggal").value;   // date input

    // Validasi: pastikan semua field sudah terisi
    if (!name || !nim || !peminatan || !alamat || !tanggal) {
        alert("⚠️ Harap isi semua field terlebih dahulu!");
        return;
    }

    // Tampilkan semua data via alert
    alert(
        "Nama : "       + name              + "\n" +
        "NIM : "        + nim               + "\n" +
        "Peminatan : "  + peminatan.value   + "\n" +
        "Alamat : "     + alamat            + "\n" +
        "Angkatan : "   + angkatan          + "\n" +
        "Tanggal : "    + tanggal
    );
}
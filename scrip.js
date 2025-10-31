// Fitur 1: Munculkan pop-up saat tombol ditekan
function tampilkanPesan() {
    alert("Terima kasih! Silakan isi formulir reservasi di bawah 😊");
}

// Fitur 2: Validasi form sederhana
function validasiForm() {
    const nama = document.getElementById("nama").value;
    const tanggal = document.getElementById("tanggal").value;
    const jumlah = document.getElementById("jumlah").value;

    if (nama === "" || tanggal === "" || jumlah === "") {
        alert("Harap isi semua data sebelum mengirim!");
        return false; // hentikan pengiriman form
    } else {
        alert("Reservasi berhasil dikirim! 🎉");
        return true;
    }
}

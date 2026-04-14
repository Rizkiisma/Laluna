// Target Launching: 15 Mei 2026
const launchDate = new Date("May 15, 2026 00:00:00").getTime();

function updateTimer() {
    const now = new Date().getTime();
    const distance = launchDate - now;

    // Hitung Hari, Jam, Menit, Detik
    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);

    // Tampilkan hasil ke HTML
    document.getElementById("days").innerText = d < 10 ? "0" + d : d;
    document.getElementById("hours").innerText = h < 10 ? "0" + h : h;
    document.getElementById("minutes").innerText = m < 10 ? "0" + m : m;
    document.getElementById("seconds").innerText = s < 10 ? "0" + s : s;

    // Jika waktu habis
    if (distance < 0) {
        clearInterval(timerInterval);
        document.querySelector("h3").innerText = "WE ARE LIVE!";
    }
}

// Jalankan timer setiap 1 detik
const timerInterval = setInterval(updateTimer, 1000);

// Panggil sekali di awal agar tidak menunggu 1 detik pertama
updateTimer();

// --- FITUR INTERAKTIF: NOTIFY ME ---

const notifyBtn = document.getElementById('notifyBtn');

notifyBtn.addEventListener('click', () => {
    // Meminta email melalui prompt sederhana
    const userEmail = prompt("Masukkan email Anda untuk mendapatkan notifikasi peluncuran:");

    // Validasi sederhana: Tidak boleh kosong dan harus ada '@'
    if (userEmail === null) {
        // Jika user menekan 'Cancel'
        return; 
    } else if (userEmail === "") {
        alert("Email tidak boleh kosong!");
    } else if (!userEmail.includes("@")) {
        alert("Format email salah! Harus mengandung karakter '@'");
    } else {
        // Jika valid, tampilkan pesan sukses
        alert(`Terima kasih! Notifikasi akan dikirim ke: ${userEmail}`);
        
        // Opsional: Mengubah teks tombol setelah diklik
        notifyBtn.innerText = "Subscribed!";
        notifyBtn.style.background = "#4b2d04";
        notifyBtn.disabled = true;
    }
});
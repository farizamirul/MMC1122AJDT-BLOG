// Fungsi untuk kesan tambahan bila pengguna klik
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        // Logik apabila mouse masuk (optional)
        card.addEventListener('mouseenter', () => {
            console.log("Melihat berita: " + card.querySelector('h3').textContent);
        });

        // Logik apabila kotak diklik
        card.addEventListener('click', function() {
            // Kita boleh tambah kesan loading atau bunyi di sini jika mahu
            this.style.opacity = "0.7";
        });
    });
});

document.getElementById('searchForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let query = document.getElementById('searchInput').value;
    let site = "johorsoutherntigers.com.my"; // Tukar kepada domain anda nanti
    window.location.href = `https://www.google.com/search?q=site:${site}+${query}`;
});
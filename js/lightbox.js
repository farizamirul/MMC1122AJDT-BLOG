// Kod ini akan berjalan bila pengguna klik kotak
document.querySelectorAll('.card').forEach(kotak => {
    kotak.addEventListener('click', function() {
        console.log("Membuka berita: " + this.querySelector('h3').innerText);
    });
});

// Efek tambahan: Konsol log bila mouse masuk ke kotak
document.querySelectorAll('.card').forEach(kotak => {
    kotak.addEventListener('mouseenter', () => {
        console.log("Mouse hala ke kotak!");
    });
});

const targetDate = new Date("Jan 18, 2026 20:15:00").getTime();

setInterval(function() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerHTML = 
        days + "d " + hours + "h " + minutes + "m " + seconds + "s ";
    
    if (distance < 0) {
        document.getElementById("countdown").innerHTML = "MATCH DAY";
    }
}, 1000);

document.getElementById('searchForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let query = document.getElementById('searchInput').value;
    let site = "johorsoutherntigers.com.my"; // Tukar kepada domain anda nanti
    window.location.href = `https://www.google.com/search?q=site:${site}+${query}`;
});
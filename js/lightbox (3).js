function scrollReveal() {
    const rows = document.querySelectorAll(".reveal");

    rows.forEach(row => {
        const windowHeight = window.innerHeight;
        const elementTop = row.getBoundingClientRect().top;
        const revealPoint = 150;

        if (elementTop < windowHeight - revealPoint) {
            row.classList.add("active");
        }
    });
}

// Jalankan fungsi semasa skrol dan semasa mula buka web
window.addEventListener("scroll", scrollReveal);
window.onload = scrollReveal;

document.getElementById('searchForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let query = document.getElementById('searchInput').value;
    let site = "johorsoutherntigers.com.my"; // Tukar kepada domain anda nanti
    window.location.href = `https://www.google.com/search?q=site:${site}+${query}`;
});
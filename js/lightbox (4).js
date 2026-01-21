// Anda boleh tambah link gambar baru dalam array ini
const images = [
    "https://johorsoutherntigers.com.my/wp-content/uploads/2021/01/SSI-scaled.jpg",
    "https://pbs.twimg.com/media/ERpL69cU8AA2B4Z.jpg"
];

let i = 0;
const slideImg = document.querySelector('.active-slide');

function changeImage() {
    i = (i + 1) % images.length;
    slideImg.src = images[i];
}

// Tukar gambar setiap 4 saat
setInterval(changeImage, 4000);// Anda boleh tambah link gambar baru dalam array ini
const images = [
    "https://johorsoutherntigers.com.my/wp-content/uploads/2021/01/SSI-scaled.jpg",
    "https://pbs.twimg.com/media/ERpL69cU8AA2B4Z.jpg"
];

let i = 0;
const slideImg = document.querySelector('.active-slide');

function changeImage() {
    i = (i + 1) % images.length;
    slideImg.src = images[i];
}

// Tukar gambar setiap 4 saat
setInterval(changeImage, 4000);

document.getElementById('searchForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let query = document.getElementById('searchInput').value;
    let site = "johorsoutherntigers.com.my"; // Tukar kepada domain anda nanti
    window.location.href = `https://www.google.com/search?q=site:${site}+${query}`;
});
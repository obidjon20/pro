// 1. Ma'lumotlar massivlari (Arrays)
const navPages = ["Home", "About Us", "Services", "Pricing", "Contact"];

const statistics = [
    { val: "10K+", label: "Satisfied Costumers", desc: "All Great Over The World" },
    { val: "4M", label: "Healthy Dishes Sold", desc: "Including Milk Shakes Smooth" },
    { val: "99.99%", label: "Reliable Support", desc: "We Provide Great Experiences" }
];

const faqs = [
    { q: "How to order?", a: "You can order via our mobile app or website easily." },
    { q: "Is there a delivery fee?", a: "Delivery is free for orders over $50." },
    { q: "What are the payment methods?", a: "We accept Visa, MasterCard, and PayPal." }
];

// 2. Navbar Dropdown Iteration
const pagesList = document.getElementById('pages-list');
navPages.forEach(page => {
    pagesList.innerHTML += `<li><a class="dropdown-item" href="#">${page}</a></li>`;
});



// 5. Dark Mode Logic
const modeBtn = document.getElementById('darkModeToggle');
modeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    modeBtn.innerText = document.body.classList.contains('dark-mode') ? "☀️ Light" : "🌙 Mode";
});

// 6. Back to Top Logic
const backTop = document.getElementById('backTop');
window.onscroll = () => {
    if (window.scrollY > 400) backTop.style.display = "block";
    else backTop.style.display = "none";
};
backTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });






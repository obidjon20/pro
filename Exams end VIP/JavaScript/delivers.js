const navPages = ["Contact","Delivers","Pricing","Sale","Orders","Support","Email","Sign UP","Sign in","Wait","Password"];

// Dropdown menyuni to'ldirish
if (pagesList) {
    pagesList.innerHTML = navPages.map(page => 
        `<li><a class="dropdown-item" href="#">${page}</a></li>`
    ).join('');
}

// Dark Mode xatosini to'g'irlash
const modeBtn = document.getElementById('darkModeBtn'); // HTML-dagi ID bilan bir xil bo'lishi shart
if (modeBtn) {
    modeBtn.onclick = () => {
        document.body.classList.toggle('dark-mode');
    };
}
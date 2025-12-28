// 1. Ma'lumotlar massivi (Rasmlar, sarlavhalar va mualliflar bilan)
const articles = [
    {
        title: "How To Order Food ?",
        author: "Perperzon",
        date: "15 DEC, 2022",
        img: "/images/1.jpg",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
    },
    {
        title: "How To Track The Order ?",
        author: "Perperzon",
        date: "15 DEC, 2022",
        img: "/images/2.2.jpg",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka"
    },
    {
        title: "How To Manage Cards ?",
        author: "Perperzon",
        date: "15 DEC, 2022",
        img: "/images/3.jpg",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John"
    },
    {
        title: "Tips & Tricks For Business",
        author: "Perperzon",
        date: "15 DEC, 2022",
        img: "/images/4.jpg",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
    },
    {
        title: "How To Control Money ?",
        author: "Perperzon",
        date: "15 DEC, 2022",
        img: "/images/5.jpg",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike"
    },
    {
        title: "Top 5 Business Ideas",
        author: "Perperzon",
        date: "15 DEC, 2022",
        img: "/images/6.jpg",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amina"
    }
];

// 2. HTML dagi konteynerni tanlash
const container = document.getElementById('articles-list');

// 3. Konteynerni tozalash (xatolarni oldini olish uchun)
container.innerHTML = "";

// 4. Iteratsiya (forEach tsikli orqali kartalarni yaratish)
articles.forEach(item => {
    const card = `
        <div class="col-12 col-md-6 col-lg-4 d-flex align-items-stretch">
            <div class="card border-0 shadow-sm p-3 w-100" style="border-radius: 25px; transition: transform 0.3s ease;">
                
                <img src="${item.img}" 
                     class="card-img-top mb-3" 
                     style="height: 200px; border-radius: 20px; object-fit: cover;" 
                     alt="${item.title}">
                
                <div class="card-body p-0 text-start d-flex flex-column">
                    <h5 class="card-title fw-bold" style="font-size: 1.1rem; color: #333;">${item.title}</h5>
                    
                    <div class="mt-auto pt-4 d-flex align-items-center justify-content-between">
                        <div class="d-flex align-items-center">
                            <img src="${item.avatar}" 
                                 class="rounded-circle me-2 bg-light" 
                                 style="width: 38px; height: 38px; object-fit: cover;" 
                                 alt="avatar">
                            <div>
                                <p class="text-muted m-0" style="font-size: 10px; letter-spacing: 0.5px;">Written By</p>
                                <h6 class="fw-bold m-0" style="font-size: 13px;">${item.author}</h6>
                            </div>
                        </div>
                        <span class="text-muted fw-bold" style="font-size: 11px;">${item.date}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Kartani HTMLga qo'shish
    container.innerHTML += card;
});const faqData = [
    {
        question: "How long does delivery take?",
        answer: "You Can Get Information By Contacting Our Support Team Have 24/7 Service. What’s The Difference Between Free And Paid Plan?"
    },
    {
        question: "How Does It Work ?",
        answer: "Our service works by connecting you with the best local restaurants and delivering food directly to your doorstep within minutes."
    },
    {
        question: "How does your food delivery service work?",
        answer: "Simply browse the menu, select your favorite dishes, pay securely, and track your order in real-time."
    },
    {
        question: "What payment options do you accept?",
        answer: "We accept all major credit cards, PayPal, and various digital wallets like Apple Pay and Google Pay."
    },
    {
        question: "Do you offer discounts or promotions?",
        answer: "Yes, we regularly offer promo codes and seasonal discounts. Check our 'Popular' section for daily deals!"
    }
];

const faqContainer = document.getElementById("faqAccordion");

faqData.forEach((item, index) => {
    faqContainer.innerHTML += `
        <div class="accordion-item border-0 border-bottom py-3">
            <h2 class="accordion-header">
                <button class="accordion-button fw-bold bg-white shadow-none ${index !== 0 ? 'collapsed' : ''}" 
                        type="button" 
                        data-bs-toggle="collapse" 
                        data-bs-target="#faq-${index}">
                    ${item.question}
                </button>
            </h2>
            <div id="faq-${index}" 
                 class="accordion-collapse collapse ${index === 0 ? 'show' : ''}" 
                 data-bs-parent="#faqAccordion">
                <div class="accordion-body text-muted small">
                    ${item.answer}
                </div>
            </div>
        </div>
    `;
});
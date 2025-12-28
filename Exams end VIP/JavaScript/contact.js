// 1. 5 ta taom uchun ma'lumotlar massivi
const dishesData = [
  {
    name: "The Chicken King",
    time: "24min",
    rating: "4.8",
    image: "/images/3fa030f0094b9cac478897f8edf6966424239499.png" // O'zingizdagi rasm yo'li
  },
  {
    name: "Chicken Hell",
    time: "18min",
    rating: "4.5",
    image: "/images/259cf2c1193802abe3931db16bc288773b680095.png"
  },
  {
    name: "Swe Dish",
    time: "30min",
    rating: "4.9",
    image: "/images/3fa030f0094b9cac478897f8edf6966424239499.png"
  },
  {
    name: "Fish Hell Veg",
    time: "22min",
    rating: "4.2",
    image: "/images/259cf2c1193802abe3931db16bc288773b680095.png"
  },

];
 const dishData=[
  {
    name: "Swe Dish",
    time: "30min",
    rating: "4.9",
    image: "/images/3fa030f0094b9cac478897f8edf6966424239499.png"
  },
  {
    name: "Fish Hell Veg",
    time: "22min",
    rating: "4.2",
    image: "/images/259cf2c1193802abe3931db16bc288773b680095.png"
  },

 ]


// 2. HTML dagi "dishes" id li elementni ushlab olamiz
const dishesContainer = document.getElementById("dishes");

// 3. Ma'lumotlarni aylantirib, ekranga chiqaramiz
dishesData.forEach(dish => {
  dishesContainer.innerHTML += `
    <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
      <div class="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
        <img src="${dish.image}" class="card-img-top w-100" style="height: 250px; object-fit: cover;" alt="${dish.name}">
        
        <div class="card-body d-flex justify-content-between align-items-center py-3 px-3">
          <div>
            <h6 class="fw-bold mb-1" style="font-size: 0.9rem;">${dish.name}</h6>
            <div class="d-flex align-items-center gap-1">
              <small class="text-muted" style="font-size: 0.75rem;">${dish.time} • </small>
              <i class="bi bi-star-fill text-primary" style="font-size: 0.7rem;"></i>
              <small class="text-muted" style="font-size: 0.75rem;">${dish.rating}</small>
            </div>
          </div>
          
          <div class="bg-light rounded-2 p-2 d-flex align-items-center justify-content-center" style="cursor: pointer;">
            <i class="bi bi-bookmark-fill text-primary" style="font-size: 0.9rem;"></i>
          </div>
        </div>
      </div>
    </div>
  `;
});



// 1. Sabzavotli taomlar uchun ma'lumotlar
const vegDishesData = [
    {
        name: "Fresh Veggie Mix",
        time: "15min",
        rating: "4.5",
        image: "/images/259cf2c1193802abe3931db16bc288773b680095.png"
    },
    {
        name: "Roasted Vegetables",
        time: "20min",
        rating: "4.7",
        image: "/images/3fa030f0094b9cac478897f8edf6966424239499.png"
    }
];

// 2. HTML dagi "dish" id li elementni ushlab olamiz
const vegContainer = document.getElementById("dish");

// 3. Ma'lumotlarni aylantirib, ekranga chiqaramiz
vegDishesData.forEach(dish => {
    vegContainer.innerHTML += `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
                <img src="${dish.image}" class="card-img-top w-100" style="height: 200px; object-fit: cover;" alt="${dish.name}">
                
                <div class="card-body d-flex justify-content-between align-items-center py-3">
                    <div>
                        <h6 class="fw-bold mb-1" style="font-size: 0.9rem;">${dish.name}</h6>
                        <div class="d-flex align-items-center gap-1">
                            <small class="text-muted" style="font-size: 0.75rem;">${dish.time} • </small>
                            <i class="bi bi-star-fill text-primary" style="font-size: 0.7rem;"></i>
                            <small class="text-muted" style="font-size: 0.75rem;">${dish.rating}</small>
                        </div>
                    </div>
                    
                    <div class="bg-light rounded-2 p-2 d-flex align-items-center justify-content-center">
                        <i class="bi bi-bookmark-fill text-primary" style="font-size: 0.9rem;"></i>
                    </div>
                </div>
            </div>
        </div>
    `;
});
const faqData = [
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
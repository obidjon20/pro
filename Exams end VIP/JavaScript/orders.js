// 1. Ma'lumotlar massivi (Data)
const articlesData = [
    {
        title: "How To Deposit In DaPay ?",
        image: "/images/1.jpg",
        author: "Perperzon",
        date: "15 DEC, 2022"
    },
    {
        title: "Top 5 Business Ideas",
        image: "/images/6.jpg",
        author: "Perperzon",
        date: "15 DEC, 2022"
    },
    {
        title: "How To Control Money ?",
        image: "/images/5.jpg",
        author: "Perperzon",
        date: "15 DEC, 2022"
    }
];

// 2. Iteratsiya funksiyasi
const renderArticles = () => {
    const container = document.getElementById('articles-container');
    
    // Massivni aylanib chiqish (Iteration)
    const content = articlesData.map(article => `
        <div class="card border-0 shadow-lg rounded-4 mb-4 p-4"> 
            <img src="${article.image}" class="card-img-top rounded-4 mb-3 w-50 alt="${article.title}">
            <div class="card-body p-0"
        
                <h6 class="fw-bold mb-2">${article.title}</h6>
                <div class="d-flex ">
                    <img src="https://i.pravatar.cc/100?u=${article.title}" class="rounded-circle me-2" width="30" height="30">
                    <div style="line-height: 1.1;">
                        <span class="text-muted d-block" style="font-size: 0.65rem;">Written By</span>
                        <strong style="font-size: 0.85rem;">${article.author}</strong>
                    </div>  
                    <span class="ms-auto text-muted" style="font-size: 0.65rem;">${article.date}</span>
                </div>
            </div>
        </div>
    `).join(''); // Massiv elementlarini birlashtirish

    container.innerHTML = content;
};

// Sahifa yuklanganda funksiyani ishga tushirish
document.addEventListener('DOMContentLoaded', renderArticles);































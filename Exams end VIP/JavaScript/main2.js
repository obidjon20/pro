// ================= TOP RESTAURANTS =================
const restaurantsData = [
  {
    name: "The Chicken King",
    time: "24min",
    rating: 4.8,
    tag: "Healthy",
    img: "images/bir.png"
  },
  {
    name: "The Burger King",
    time: "24min",
    rating: 4.9,
    tag: "Trending",
    img: "images/2.png"
  },
  {
    name: "The Chicken King",
    time: "24min",
    rating: 4.8,
    tag: "Healthy",
    img: "images/bir.png"
  }
];

const restaurantsContainer = document.getElementById("restaurants");

restaurantsData.forEach(item => {
  restaurantsContainer.innerHTML += `
    <div class="col-md-4 col-sm-6">
      <div class="card shadow-sm h-100 border-0">
        <img src="${item.img}" class="card-img-top" alt="restaurant">

        <div class="card-body">
          <span class="badge ${
            item.tag === "Trending" ? "bg-danger" : "bg-warning text-dark"
          } mb-2">
            ${item.tag}
          </span>

          <h5 class="card-title mt-2">${item.name}</h5>

          <div class="d-flex justify-content-between text-muted">
            <small>${item.time}</small>
            <small>⭐ ${item.rating}</small>
          </div>
        </div>
      </div>
    </div>
  `;
});

const dishesData = [
  { name: "Chicken Hell", time: "24min", price: 12.99 },
  { name: "Swe Dish", time: "34min", price: 19.99 },
  { name: "Swe Dish", time: "34min", price: 19.99 },
  { name: "Chicken Hell", time: "24min", price: 12.99 } 

];

const dishesContainer = document.getElementById("dishes");

dishesData.forEach(dish => {
  dishesContainer.innerHTML += `
    <div class="col-md-3 col-sm-6">
      <div class="card shadow-sm h-100">
        <img src="images/3fa030f0094b9cac478897f8edf6966424239499.png" class="card-img-top" alt="food">
        <div class="card-body">
          <h6 class="card-title">${dish.name}</h6>
          <small class="text-muted">${dish.time}</small>

          <div class="d-flex justify-content-between align-items-center mt-2">
            <strong>$${dish.price}</strong>
            <button class="btn btn-sm btn-primary">+</button>
          </div>
        </div>
      </div>
    </div>
  `;
});


const ordersData = [
  { name: "Chicken Hell", status: "On The Way" },
  { name: "Swe Dish", status: "Delivered" },
  { name: "Fish Hell Veg", status: "Cancelled" }
];

const ordersContainer = document.getElementById("orders");

ordersData.forEach(order => {
  ordersContainer.innerHTML += `
    <li class="list-group-item d-flex justify-content-between">
      <span>${order.name}</span>
      <span class="text-muted">${order.status}</span>
    </li>
  `;
});

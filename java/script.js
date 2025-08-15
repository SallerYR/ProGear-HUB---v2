// Product population for products.html
//READ ME =
// Java script not update for ProGearHub 
 const products = [
  { name: "Red Wine", price: 25, img: "https://via.placeholder.com/150?text=Red+Wine" },
  { name: "White Wine", price: 22, img: "https://via.placeholder.com/150?text=White+Wine" },
  { name: "Wine Cooler", price: 15, img: "https://via.placeholder.com/150?text=Cooler" },
  { name: "Corkscrew", price: 10, img: "https://via.placeholder.com/150?text=Corkscrew" }
];

window.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById("products");
  if (container) {
    products.forEach(p => {
      container.innerHTML += `
        <div class="product">
          <img src="${p.img}" alt="${p.name}">
          <h3>${p.name}</h3>
          <p>$${p.price}</p>
        </div>
      `;
    });
  }
});

const wines = [
  {
    name: "Red Merlot",
    price: 25,
    image: "https://via.placeholder.com/200x250?text=Red+Merlot",
    description: "Deep flavor with a smooth finish."
  },
  {
    name: "White Chardonnay",
    price: 22,
    image: "https://via.placeholder.com/200x250?text=Chardonnay",
    description: "Crisp and fruity with floral notes."
  },
  {
    name: "Rosé Blend",
    price: 20,
    image: "https://via.placeholder.com/200x250?text=Rosé+Blend",
    description: "Perfectly balanced for warm days."
  },
  {
    name: "Sparkling Brut",
    price: 30,
    image: "https://via.placeholder.com/200x250?text=Brut",
    description: "Effervescent and celebratory."
  }
];

window.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById("products");
  if (container) {
    wines.forEach(wine => {
      const productDiv = document.createElement('div');
      productDiv.className = 'product';

      productDiv.innerHTML = `
        <img src="${wine.image}" alt="${wine.name}">
        <h3>${wine.name}</h3>
        <p>${wine.description}</p>
        <p class="price">$${wine.price.toFixed(2)}</p>
        <button>Add to Cart</button>
      `;

      container.appendChild(productDiv);
    });
  }
});
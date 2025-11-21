let products = JSON.parse(localStorage.getItem("products")) || [];

const grid = document.getElementById("product-grid");
const categoryButtons = document.querySelectorAll(".cat-btn");

function renderProducts(list){
  grid.innerHTML = "";

  if(list.length === 0){
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  list.forEach((p) =>{
    let card = document.createElement("div");
    card.className = "card";
console.log(p,"img")
    card.innerHTML = `
      <img src="${p.image}" >
      <h3>${p.name}</h3>
      <div class="price">$${p.price}</div>
      <div>⭐ ${p.reviews} reviews</div>
      <div class="meta">
        <span>${p.category}</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

function getActiveCategory(){
  let active = document.querySelector(".cat-btn.active");
  return active ? active.dataset.cat : "All";
}

function getFilteredProducts(){
  let cat = getActiveCategory();
  return cat === "All" ? products : products.filter(p => p.category === cat);
}

function applyActiveFilter(){
  renderProducts(getFilteredProducts());
}

categoryButtons.forEach(btn =>{
  btn.onclick = ()=>{
    categoryButtons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    applyActiveFilter();
  }
});

renderProducts(products);
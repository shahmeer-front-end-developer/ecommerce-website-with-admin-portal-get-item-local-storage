const form = document.getElementById("addForm");
const currentList = document.getElementById("currentList");

function loadCurrentProducts() {
    const list = JSON.parse(localStorage.getItem("products")) || [];
    if (list.length === 0) {
        currentList.innerHTML = "<p>No Products</p>";
        return;
    }
    // currentList.innerHTML =
    //     "<ul>" + list.map(p => `<li>${p.name} - ${p.category}</li>`).join("") + "</ul>";

        list.forEach((p) =>{
    let card = document.createElement("div");
    card.className = "card";
console.log(p,"img")
    card.innerHTML = `
      <img src="${p.image || "https://via.placeholder.com/300"}" >
      <h3>${p.name}</h3>
      <div class="price">$${p.price}</div>
      <div>⭐ ${p.reviews} reviews</div>
      <div class="meta">
        <span>${p.category}</span>
      </div>
    `;
    currentList.appendChild(card);
  });
}

form.onsubmit = e => {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let price = document.getElementById("price").value.trim();
    let reviews = document.getElementById("reviews").value.trim();

    let image = document.getElementById("image").value.trim();
    if (image === "") image = "https://via.placeholder.com/300";

    let category = document.getElementById("category").value;
    console.log(category)

    let products = JSON.parse(localStorage.getItem("products")) || [];

    products.push({ name, price, reviews, image, category });

    localStorage.setItem("products", JSON.stringify(products));

    alert("Product Added!");
    form.reset();
    loadCurrentProducts();
};

loadCurrentProducts();

const createCard = (product) => `
  <div class="col">
    <div class="box">
      <a href="product.html?id=${product.id}">
        <img src="${product.image}" alt="${product.name}">
      </a>
      <div class="info">
        <h3 class="title">${product.name}</h3>
        <p class="price">$${product.price}</p>
        <button class="btn" data-id="${product.id}">Add to Cart</button>
      </div>
    </div>
  </div>
`;

const showProducts = async () => {
  const grid = document.querySelector("#product-grid");

  try {
    const response = await fetch("products.json");
    if (!response.ok) {
      throw new Error("products.json was not found");
    }
    const products = await response.json();
    grid.innerHTML = products.map(createCard).join("");
  } catch {
    grid.innerHTML = `<p class="col-12">Sorry, the products could not be loaded.</p>`;
  }
};

showProducts();

const fillProduct = (product) => {
  document.title = `${product.name} - Nike`;
  document.querySelector("h1").textContent = product.name;
  document.querySelector(".price").textContent = formatPrice(product.price);

  const picture = document.querySelector(".pic");
  picture.src = product.image.replace("400x400", "800x800");
  picture.alt = product.name;
};

const readQty = () => {
  const input = document.querySelector("#qty");
  const qty = Math.min(10, Math.max(1, Math.round(Number(input.value))));
  input.value = qty;
  return qty;
};

const listenForAddToCart = (id) => {
  document.querySelector(".btn").addEventListener("click", () => {
    addToCart(id, readQty());
    updateBadge();
  });
};

const showProduct = async () => {
  try {
    const id = Number(new URLSearchParams(location.search).get("id"));
    const products = await loadProducts();
    const product = products.find((item) => item.id === id);
    if (!product) {
      throw new Error("No product has this id");
    }
    fillProduct(product);
    listenForAddToCart(id);
  } catch {
    document.querySelector("#product-detail").innerHTML = `
      <p class="col-12">Sorry, this product could not be loaded.
        <a class="shop-link" href="index.html">Back to the shop</a></p>
    `;
  }
};

showProduct();

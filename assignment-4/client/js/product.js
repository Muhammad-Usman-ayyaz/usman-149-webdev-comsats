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
  const qty = limitQty(Math.round(Number(input.value)));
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
    const id = new URLSearchParams(location.search).get("id");
    const product = await loadProduct(id);
    fillProduct(product);
    listenForAddToCart(product._id);
  } catch {
    document.querySelector("#product-detail").innerHTML = `
      <p class="col-12">Sorry, this product could not be loaded.
        <a class="shop-link" href="index.html">Back to the shop</a></p>
    `;
  }
};

showProduct();

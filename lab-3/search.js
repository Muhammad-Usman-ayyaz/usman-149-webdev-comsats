const products = [
  "Nike Air Max 90",
  "Nike Air Force 1",
  "Nike Pegasus 41",
  "Nike Dunk Low",
  "Nike Vomero 17",
  "Nike Blazer Mid '77",
  "Nike Invincible 3",
  "Air Jordan 1 Low",
  "Nike Cortez",
  "Nike Metcon 9"
];

const search = document.querySelector("#search");
const results = document.querySelector("#results");

const show = (list) => {
  if (list.length === 0) {
    results.innerHTML = "<li>No products found</li>";
  } else {
    results.innerHTML = list.map((name) => `<li>${name}</li>`).join("");
  }
};

search.addEventListener("input", () => {
  const text = search.value.trim().toLowerCase();
  show(products.filter((name) => name.toLowerCase().includes(text)));
});

show(products);

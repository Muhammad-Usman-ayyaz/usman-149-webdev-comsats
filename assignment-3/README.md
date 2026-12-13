# Assignment 3 - Cart, Validation and Live Data

- **Name:** Muhammad Usman
- **Roll number:** FA24-BCS-149
- **Course:** CSC336 Web Technologies

Same reference site as Assignment 2: https://www.nike.com

## How to run

The pages use `fetch()`, so open them through a local server such as VS Code Live Server.
Opening the files by double-click will not load the products.

## Folder structure

```
assignment-3/
  index.html        home page with the product grid
  product.html      one product
  cart.html         the cart
  checkout.html     the checkout form
  products.json     product data
  README.md
  css/
    style.css       the only stylesheet
  js/
    cart.js         shared: cart storage, header count, loading products
    shop.js         home page
    product.js      product page
    cart-page.js    cart page
    checkout.js     checkout validation
```

## Features

### Add to Cart
"Add to Cart" adds the product to the cart and updates the count in the header. The cart is kept
in `localStorage`, so it stays when you change page. Files: `js/cart.js`, `js/shop.js`.

### Cart page
Lists the items in the cart. You can change the quantity or remove an item, and the total is
recalculated with `reduce()`. File: `js/cart-page.js`.

### Checkout validation
Name, email, phone and address are checked with regular expressions. A wrong field shows an
error and the order is not placed until all fields are valid. File: `js/checkout.js`.

### Product data with Fetch
Products are stored in `products.json` and loaded with `fetch()`. The home grid is built from
this data. File: `js/shop.js`.

### Product page
Shows the product chosen on the home page, using the `id` in the address, and adds the chosen
quantity to the cart. File: `js/product.js`.

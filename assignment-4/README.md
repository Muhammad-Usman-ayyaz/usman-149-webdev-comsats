# Assignment 4 - A Real Backend: API, Database and Login

- **Name:** Muhammad Usman
- **Roll number:** FA24-BCS-149
- **Course:** CSC336 Web Technologies

Same reference site as Assignment 2: https://www.nike.com

## How to run

See [server/README.md](server/README.md). In short, with MongoDB running:

```
cd server
npm install
node seed.js
npm run dev
```

Then open http://localhost:5000

## Folder structure

```
assignment-4/
  README.md
  client/                 frontend
    index.html, product.html, cart.html, checkout.html, login.html, register.html
    css/style.css
    js/cart.js, shop.js, product.js, cart-page.js, checkout.js, auth.js
  server/                 backend
    server.js
    seed.js
    package.json, package-lock.json
    config/
    middlewares/          logger.js, auth.js
    models/               Product.js, User.js, Order.js
    routes/api/           products.js, auth.js, orders.js
```

## Features

### REST API
The server gives products, accounts and orders through `/api/...` addresses. It answers in JSON
with status codes such as 200, 201, 400, 401 and 404. The code is in `server/routes/api/`.

### MongoDB
Products, users and orders are saved in MongoDB using Mongoose models. They replace the
`products.json` file of Assignment 3. The code is in `server/models/`.

### Password hashing with bcrypt
A password is hashed with bcrypt before it is saved, so the database never holds the real
password, and it is never sent back to the browser. The code is in `server/routes/api/auth.js`.

### Session login
After register or login the server remembers the user in a session, and the browser keeps a
cookie for 30 minutes. Only a logged-in user can place an order.

### Custom middleware
`logger` prints the method and address of every request. `requireLogin` answers 401 when nobody
is logged in. Both are in `server/middlewares/`.

### Frontend fetch
The pages use `fetch()` to get products, register, log in, log out and place orders. The login
and register forms are checked with regular expressions first. The code is in `client/js/`.

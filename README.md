
# Eves Shop

The front end of **Eves Shop**, a dropshipping store. Customers browse products, fill a cart, create an account and place orders, then follow each order's status and tracking number. It talks to the [Eves Shop API](https://github.com/eve-beep-ij/eves-shop-api), a Django REST backend.

## Screenshots

![Home page](screenshots/home.png)
![Cart](screenshots/cart.png)
![My orders](screenshots/my-orders.png)

## What a customer can do

- Browse products, search by name and filter by category
- Open a product page, pick a quantity and add it to the cart
- Change quantities or remove items in the cart. The cart is saved in the browser, so it survives a page refresh
- Register and log in. Checkout and order pages are only open to logged-in customers, and anyone who isn't logged in is sent to the login page and returned to checkout afterwards
- Enter delivery details and place an order
- Follow every order on the My Orders page: its status (Order received, Processing, Shipped, Delivered or Cancelled) and its tracking number

## Pages

| Page | Address | Who can open it |
| --- | --- | --- |
| Home | `/` | Anyone |
| Products | `/products` | Anyone |
| Product detail | `/products/:slug` | Anyone |
| Cart | `/cart` | Anyone |
| Login | `/login` | Anyone |
| Register | `/register` | Anyone |
| Checkout | `/checkout` | Logged in |
| Order confirmation | `/order-success/:id` | Logged in |
| My orders | `/my-orders` | Logged in |

## Tech stack

- React with Vite
- React Router
- Axios
- Bootstrap
- Context API for login and the cart

## How it works

- `src/api.js` is the one place that knows the backend address. It adds the login token to every request automatically
- `src/context/AuthContext.jsx` remembers who is logged in and provides login, register and logout to every page
- `src/context/CartContext.jsx` keeps the cart. The total shown on screen is only for display. The backend works out the real price from its own product list when an order is placed, so a price cannot be changed from the browser
- `src/components/ProtectedRoute.jsx` keeps logged-out visitors away from checkout and the order pages

## Run it on your computer

You need Node.js and the [Eves Shop API](https://github.com/eve-beep-ij/eves-shop-api) running on `http://127.0.0.1:8000`.

```bash
git clone https://github.com/eve-beep-ij/eves-shop-frontend.git
cd eves-shop-frontend
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Pointing it at a live backend

By default the app talks to `http://127.0.0.1:8000/api`. To use another backend, set this environment variable before building (on Vercel, add it under Environment Variables):

```
VITE_API_URL=https://your-backend-address/api
```

Do not put a slash at the end.

## Project structure

```
src/
  api.js            Backend address and login token
  main.jsx          App start, with login and cart providers
  App.jsx           List of pages and their addresses
  components/       Navbar, Footer, ProductCard, ProtectedRoute, StatusBadge
  context/          AuthContext and CartContext
  pages/            Home, Products, ProductDetail, Cart, Login, Register,
                    Checkout, OrderSuccess, MyOrders
  utils/            formatPrice
```

## Status

The shop works from start to finish on a local computer. Still to do:

- Online payment with Paystack
- Deployment

## Backend

The Django API for this shop is in [eves-shop-api](https://github.com/eve-beep-ij/eves-shop-api).
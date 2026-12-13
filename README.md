# Product Explorer

A React app to browse products from a public API, search and filter them, view product details, and manage a shopping cart.

## Features

- Product list fetched from the [DummyJSON](https://dummyjson.com/products) API, with loading and error states
- Search with a 500ms debounce (custom `useDebounce` hook)
- Category filter, which works together with search
- Product detail page (`/product/:id`)
- Cart built with Context API and `useReducer` (add, remove, change quantity)
- Cart item count in the navbar and total price on the cart page
- Cart saved in `localStorage`, so it stays after a page refresh

## Tech Stack

- React (Vite)
- React Router
- Tailwind CSS
- DummyJSON API

## Project Structure

```
src/
├── components/   Navbar, ProductCard
├── context/      CartContext, CartProvider
├── hooks/        useCart, useDebounce
├── pages/        Home, ProductDetail, Cart
├── App.jsx
└── main.jsx
```

## Getting Started

1. Clone the repository

```bash
git clone https://github.com/Abdul-Samad16/product-explorer-025.git
cd product-explorer-025
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open the link shown in the terminal (usually http://localhost:5173)

## Live Demo

https://product-explorer-025.vercel.app

## Screenshots

### Home
![Home page](screenshots/home.png)

### Search and Filter
![Search and filter](screenshots/search.png)

### Product Detail
![Product detail](screenshots/detail.png)

### Cart
![Cart page](screenshots/cart.png)

## Author

Abdul Samad
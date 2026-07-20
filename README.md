# Product Inventory App

A Product Inventory Management application built with React and Redux Toolkit. 
The application provides product management, authentication, cart, wishlist, order tracking and user settings functionality.

## Features

- User Authentication
  - Login
  - Forgot Password
  - OTP Verification
  - Reset Password
  - Change Password

- Dashboard
  - Total Products
  - Total Categories
  - Low Stock Products
  - Average Product Price
  - Charts using Recharts

- Product Management
  - Product Listing
  - Search Products
  - Category Filter
  - Price Filter
  - Rating Filter
  - Sorting
  - Pagination
  - Product Details
  - Add Product
  - Edit Product
  - Delete Product

- Shopping Cart
  - Add to Cart
  - Remove from Cart
  - Increase Quantity
  - Decrease Quantity
  - Total Items
  - Total Price

- Wishlist
  - Add Product
  - Remove Product

- Orders
  - View Orders
  - Search by User Name
  - Pagination

- User Profile
  - Update Profile
  - Change Password UI

- Settings
  - Light Theme
  - Dark Theme
  - Theme saved in Local Storage

- Protected Routes

- Responsive Design

- Toast Notifications

## State Management

Redux Toolkit is used for managing application state.

Slices used:

- userSlice
- cartSlice
- wishlistSlice
- themeSlice

RTK Query is used for:

- Authentication
- Products
- Users
- Orders

## Tech Stack

This project uses a free public test API called `dummyjson.com` for data.

- React 
- Vite (for fast dev server and build)
- React Router DOM (for routing/pages)
- Redux Toolkit + RTK Query
- Tailwind CSS (for styling)
- MUI 
- React Hook Form + Yup (for forms and form validation)
- Recharts (for dashboard charts)
- React Hot Toast (for popup messages)

**API used:** [dummyjson.com](https://dummyjson.com) 

## Project Structure

```
product-inventory-app/
├── public/
├── src/
│   ├── app/            # redux store setup
│   ├── assets/         # images, icons
│   ├── components/     # reusable UI parts (Input, ProductCard, DialogBox, )
│   ├── constants/       # constant values (like sidebar menu list)
│   ├── features/         # RTK Query API files (product, auth, user, order)
│   ├── layout/           # layout parts (Sidebar, TopBar, MainContainer, AuthContainer)
│   ├── pages/            # all pages (Dashboard, ProductsList, Cart, etc.)
│   │   └── auth/          # login/forgot-password/reset-password pages
│   ├── redux/             # redux slices (cart, wishlist, user, theme)
│   ├── App.jsx
│   ├── main.jsx
│   ├── routes.jsx        # all app routes
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Installation

1. Clone the repository
```bash
git clone https://github.com/sahilmurtuza91/product-inventory-app
```

2. Go to project folder
```bash
cd product-inventory-app
```

3. Install dependencies
```bash
npm install
```

4. Start development server
```bash
npm run dev
```

5. Open the link shown in terminal, usually:
```
http://localhost:5173
```


## Available Scripts

```bash
npm run dev       # start development server
npm run build      # make production build
npm run preview    # preview the production build
npm run lint        # check code for errors (using oxlint)
```

## API

This project uses the public `dummyjson.com` API. Base URLs used in this project:

```
https://dummyjson.com/products
https://dummyjson.com/auth
https://dummyjson.com/users
https://dummyjson.com/carts
```

Example Endpoints used:
- `GET /products` – get all products
- `GET /products/search?q=` – search product
- `GET /products/category/:category` – get product by category
- `GET /products/:id` – get single product
- `POST /products/add` – add new product
- `PUT /products/:id` – edit product
- `DELETE /products/:id` – delete product
- `POST /auth/login` – login user
- `GET /users` – get all users
- `GET /carts` – get orders (used as orders in this app)


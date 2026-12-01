# Paradise Nursery — e-plantShopping

**Paradise Nursery** (`e-plantShopping`) is an interactive online plant shop and shopping cart application built with React, Vite, and Redux Toolkit. Users can explore curated indoor houseplants grouped by category, add plants to their shopping cart, view real-time cart counts in the navigation bar, adjust item quantities, and manage their order summary.

## Features

- **Landing Page (`App.jsx`, `App.css`, `AboutUs.jsx`)**:
  - Full-bleed botanical nursery background with company overview and mission statement.
  - "Get Started" call-to-action button that transitions directly to the product catalog.
- **Product Listing Page (`ProductList.jsx`)**:
  - Persistent navigation bar with links to **Home**, **Plants**, and **Cart** (with a dynamic item count badge).
  - **18 unique houseplants** organized across **3 categories** (6 plants per category):
    - Air Purifying Plants
    - Aromatic Fragrant Plants
    - Medicinal & Low Maintenance Plants
  - Each plant card displays a botanical illustration, name, description, price, and an **Add to Cart** button that disables and updates to **Added to Cart** once added.
- **Shopping Cart Page (`CartItem.jsx`, `CartSlice.jsx`)**:
  - Powered by Redux Toolkit (`CartSlice.jsx`) with `addItem`, `removeItem`, and `updateQuantity` reducers.
  - Displays total cart items, total cart amount, and per-plant subtotals.
  - Increment (`+`), decrement (`-`), and **Delete** controls for each cart item.
  - **Continue Shopping** button to return to the catalog and **Checkout** button displaying a "Coming Soon" notice.

## Tech Stack

- **React 18** (Functional Components, `useState`, `useEffect`)
- **Redux Toolkit & React Redux** (`@reduxjs/toolkit`, `react-redux`)
- **Vite** (Build & Dev Server)
- **CSS3** (Responsive grid & flexbox layouts)

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build for production
npm run build
```

## Deployment

Configured for GitHub Pages deployment via Vite (`base: '/e-plantShopping/'`) and GitHub Actions (`.github/workflows/deploy.yml`).

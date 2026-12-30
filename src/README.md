# TravelEase: Travel Booking & Destination Discovery
A responsive React front end for browsing destinations, saving favourites and booking trips.

## Features
- Home, Destinations, Details, Booking, Wishlist, My Bookings, About and 404 pages
- Search by name, category filter and price sort, all kept in the URL
- Validated booking form, confirmation and cancellation
- Wishlist, bookings and theme saved in LocalStorage
- Light/dark mode, mobile menu, toasts, loading and empty states

## Stack
React 18, Vite, React Router, Tailwind CSS 3

## Run
Needs Node.js 20 or newer.
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview
```

## Structure
    src/components  reusable UI
    src/pages       one file per route
    src/data        destinations and validation
    src/context     wishlist, bookings, theme, toasts
    src/hooks       useLocalStorage

## Limitations
Front-end demo: no server, accounts or payments. Data stays in one browser. Testimonials and prices are sample content.
The loading skeleton is simulated because data is local. Photos load from Unsplash.
When deploying, rewrite all paths to index.html so refreshing a route works.

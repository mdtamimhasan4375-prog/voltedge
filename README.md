# VoltEdge — Electronics Megastore

A complete, realistic electronics megastore website (original fictional brand), built as a static HTML/CSS/JS project for GitHub Pages. Part of MD Tamim Hasan's professional websites pipeline (#55).

## Pages
Home, Shop (search/filter/sort), Product detail (specs, variants, colours, protection plan), Deals with countdown, Services (repair booking, trade-in estimator, installation, protection), Stores, Checkout (promo codes, VoltPoints, delivery/pickup, payment options), Sign in / Sign up / Forgot password, Account dashboard (orders with tracking timeline, wishlist, service bookings, VoltPoints, profile), About, Contact, FAQ.

## Systems (all front-end, localStorage)
- Accounts with salted SHA-256 password hashing in the browser only — passwords are never sent anywhere or stored in plain text
- Cart drawer with free-delivery progress, wishlist, 3-product side-by-side compare
- 38 products across 8 categories with fictional brands, full spec tables, variants that change price, stock indicators
- Checkout with promo codes (VOLT10 / TECH15 / FIRSTVOLT), VoltPoints earn/redeem, order placement and tracking
- Repair & installation booking, trade-in estimator, price/stock alerts, newsletter and contact forms with validation
- Dark/light theme, phone-responsive layout, toasts and modals for every action

## Images
Real photography from Pexels under its free licence, downloaded into `images/` (no hotlinks). Every file, subject and source URL is listed in `images/SOURCES.md`.

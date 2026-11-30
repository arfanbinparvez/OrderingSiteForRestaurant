# FoodOrderingWebsite — Lakeside Cafe

A full-stack restaurant ordering platform with a customer storefront and an admin management portal. Customers can browse the menu, place dine-in or takeaway orders, apply coupons, and receive an order token. Admins manage dishes, tables, orders, coupons, gallery photos, and store settings.

## Tech Stack

**Client** (React, port 3000)
- React 19, React Router DOM v7
- Create React App (react-scripts 5)
- Custom CSS theme (cream/brown/terracotta palette)

**Server** (Node.js + Express, port 5000)
- Express 5, PostgreSQL (`pg`), `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv`

**Database** (PostgreSQL)
- Database: `restaurant_data`
- Tables: `foods`, `admins`, `orders`
- Default admin: `admin` / `admin123`

## Project Structure

```
FoodOrderingWebsite/
├── client/                 # React frontend (port 3000)
│   ├── public/
│   ├── src/
│   │   ├── App.js          # All components + routing + state
│   │   ├── App.css         # Theme styles
│   │   └── index.js
│   ├── package.json
│   └── README.md           # Create React App docs
├── server/                 # Express backend (port 5000)
│   ├── db.js               # PostgreSQL connection pool
│   ├── server.js           # Entry point
│   ├── schema.sql          # DB schema + seed instructions
│   ├── routes/
│   │   ├── authRoutes.js   # Admin login / credentials
│   │   ├── foodRoutes.js   # Menu CRUD
│   │   ├── orderRoutes.js  # Order placement
│   │   └── galleryRoutes.js# Gallery photo uploads
│   ├── data/               # DB data helpers
│   └── package.json
├── .kilo/                  # Kilo agent config
├── .kombai/                # Kombai design assets
└── LakesideCafeSupportingDoc.docx
```

## Features

### Customer Storefront
- **Home page** — Hero video, falling food-item animation, About section, image gallery
- **Menu** — Dish grid with category pills, search, veg/non-veg filter, bestseller tags
- **Cart** — Quantity controls, kitchen notes, table selection (dine-in) or counter pickup (takeaway)
- **Coupons** — `FESTIVE20` (20% off), `DINE10` (10% off)
- **Order confirmation** — Token number, order summary, "Start New Order"
- **Reviews / Testimonials** — Star ratings, add your own review

### Admin Panel (`/admin`)
- **Login** — `admin` / `admin123`
- **Dashboard** — Order/revenue stats, available tables, quick links
- **Dishes** — Add, edit, delete, toggle availability, bestseller flag, image upload
- **Orders** — View all orders with status
- **Tables** — Mark tables available/occupied, set seating
- **Coupons** — Create, schedule, enable/disable coupon codes
- **Settings** — Store name/tagline/about, homepage media (images + video), gallery management, admin credentials

## Database Schema

```sql
foods       (id, name, price, image, category, description, available, vegOrNonVeg, isBestseller, created_at)
admins      (id, username, password_hash, created_at)
orders      (id, token_number, table_number, items JSONB, total, status, order_type, created_at)
```

Run `server/schema.sql` against PostgreSQL to create the tables. The default admin is created at runtime (`admin` / `admin123`) via bcrypt.

## Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL running locally
- A database named `restaurant_data` accessible by user `restaurant_data`

### 1. Set up the database

```bash
psql -U restaurant_app -d restaurant_data -f server/schema.sql
```

### 2. Start the server

```bash
cd server
npm install          # install once
npm start            # or: npm run dev (nodemon)
```

Server runs on `http://localhost:5000`.

### 3. Start the client

```bash
cd client
npm install          # install once
npm start
```

Client runs on `http://localhost:3000`.

### 4. Admin access

Open `http://localhost:3000/admin` and sign in with:
- Username: `admin`
- Password: `admin123`

## Available Scripts

**Client (`client/`)**
| Script | Purpose |
|--------|---------|
| `npm start` | Run dev server on port 3000 |
| `npm run build` | Production build to `build/` |
| `npm test` | Run test suite |

**Server (`server/`)**
| Script | Purpose |
|--------|---------|
| `npm start` | Run server on port 5000 |
| `npm run dev` | Run with nodemon (auto-restart) |

## Environment

- Client API base: `http://localhost:5000`
- Server port: `5000`
- CORS enabled for client origin

## License

ISC
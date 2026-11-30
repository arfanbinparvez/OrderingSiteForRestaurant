-- Schema for Lakeside Cafe (dine-in only)
-- Run: psql -U restaurant_app -d restaurant_data -f schema.sql

CREATE TABLE IF NOT EXISTS foods (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price INTEGER NOT NULL,
  image TEXT,
  category VARCHAR(100) DEFAULT 'Main',
  description TEXT,
  available BOOLEAN DEFAULT TRUE,
  vegOrNonVeg VARCHAR(20) DEFAULT 'veg',
  isBestseller BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  token_number INTEGER UNIQUE NOT NULL,
  table_number INTEGER NOT NULL DEFAULT 0,
  items JSONB NOT NULL,
  total INTEGER NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  order_type VARCHAR(20) DEFAULT 'dine_in',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed foods (admin will add their own dishes with photos via Admin Portal)
-- No default dishes pre-seeded

-- Create default admin (username: admin, password: admin123) -- encrypted via bcrypt at runtime

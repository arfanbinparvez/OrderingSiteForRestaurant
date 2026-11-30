const { Pool } = require("pg");

const pool = new Pool({
  user: "restaurant_app",
  host: "localhost",
  database: "restaurant_data",
  password: "123",
  port: 5432,
});

pool
  .connect()
  .then(() => console.log("Connected to PostgreSQL (restaurant_data)"))
  .catch((err) => console.error("Database connection error:", err));

module.exports = pool;

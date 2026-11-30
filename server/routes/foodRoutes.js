const express = require("express");
const pool = require("../db");
const jwt = require("jsonwebtoken");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "lakeside_cafe_secret";

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Access token required" });
  }
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token" });
    }
    req.user = user;
    next();
  });
}

// GET foods (public)
router.get("/", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, name, price, image, category, description, available, vegornonveg, isbestseller FROM foods ORDER BY id"
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch foods" });
  }
});

// POST food (admin)
router.post("/", authenticateToken, async (req, res) => {
  const { name, price, image, category, description, available, vegOrNonVeg, isBestseller } = req.body;

  if (!name || price == null) {
    return res.status(400).json({ error: "Name and price are required" });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO foods (name, price, image, category, description, available, vegornonveg, isbestseller)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, name, price, image, category, description, available, vegornonveg, isbestseller`,
      [name, price, image || null, category || "Main", description || null, available !== false, vegOrNonVeg || "veg", isBestseller || false]
    );
    res.status(201).json({ message: "Dish added successfully", food: rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add dish" });
  }
});

// PUT food (admin)
router.put("/:id", authenticateToken, async (req, res) => {
  const { id } = req.params;
  const { name, price, image, category, description, available, vegOrNonVeg, isBestseller } = req.body;

  try {
    const { rows } = await pool.query(
      `UPDATE foods
       SET name = COALESCE($1, name),
           price = COALESCE($2, price),
           image = COALESCE($3, image),
           category = COALESCE($4, category),
           description = COALESCE($5, description),
           available = COALESCE($6, available),
           vegornonveg = COALESCE($7, vegornonveg),
           isbestseller = COALESCE($8, isbestseller)
       WHERE id = $9
       RETURNING id, name, price, image, category, description, available, vegornonveg, isbestseller`,
      [name, price, image, category, description, available, vegOrNonVeg, isBestseller, id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Dish not found" });
    }
    res.json({ message: "Dish updated successfully", food: rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update dish" });
  }
});

// DELETE food (admin)
router.delete("/:id", authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    const { rowCount } = await pool.query("DELETE FROM foods WHERE id = $1", [id]);
    if (rowCount === 0) {
      return res.status(404).json({ error: "Dish not found" });
    }
    res.json({ message: "Dish deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete dish" });
  }
});

module.exports = router;

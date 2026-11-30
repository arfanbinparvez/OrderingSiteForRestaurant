const express = require("express");
const pool = require("../db");

const router = express.Router();

// POST order (dine-in or takeaway)
router.post("/", async (req, res) => {
  const { items, total, table_number, order_type } = req.body;
  const orderType = order_type === "takeaway" ? "takeaway" : "dine_in";

  if (!items || total == null || (orderType === "dine_in" && !table_number)) {
    return res.status(400).json({ error: "items, total, and table_number (for dine-in) are required" });
  }

  const resolvedTableNumber = orderType === "takeaway" ? 0 : table_number;

  try {
    // Get next token number
    const tokenRes = await pool.query(
      "SELECT COALESCE(MAX(token_number), 0) + 1 AS next_token FROM orders"
    );
    const tokenNumber = tokenRes.rows[0].next_token;

    const { rows } = await pool.query(
      `INSERT INTO orders (token_number, table_number, items, total, status, order_type)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, token_number, table_number, items, total, status, order_type, created_at`,
      [tokenNumber, resolvedTableNumber, JSON.stringify(items), total, "pending", orderType]
    );

    res.status(201).json({
      message: "Order placed successfully",
      tokenNumber: rows[0].token_number,
      order: rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to place order" });
  }
});

// GET all orders (admin)
router.get("/", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, token_number, table_number, items, total, status, order_type, created_at FROM orders ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

// GET order by token
router.get("/token/:tokenNumber", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, token_number, table_number, items, total, status, order_type, created_at FROM orders WHERE token_number = $1",
      [req.params.tokenNumber]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch order" });
  }
});

// PATCH order status (admin)
router.patch("/:id/status", async (req, res) => {
  const { status } = req.body;
  try {
    const { rows } = await pool.query(
      "UPDATE orders SET status = $1 WHERE id = $2 RETURNING id, token_number, status",
      [status, req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update order status" });
  }
});

module.exports = router;

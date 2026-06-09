const express = require("express");

const router = express.Router();

let orders = [];
let currentToken = 1;

// POST order
router.post("/", (req, res) => {
  const order = {
    tokenNumber: currentToken++,
    items: req.body.items,
    total: req.body.total
  };

  orders.push(order);

  console.log("Current Orders:");
  console.log(orders);

  res.json({
    message: "Order placed successfully",
    tokenNumber: order.tokenNumber,
    order
  });
});

// GET all orders
router.get("/", (req, res) => {
  res.json(orders);
});

module.exports = router;
const express = require("express");

const router = express.Router();

const foods = [
  {
    id: 1,
    name: "Cheese Burger",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
  },

  {
    id: 2,
    name: "Pepperoni Pizza",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591"
  },

  {
    id: 3,
    name: "Pasta Alfredo",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9"
  },

  {
    id: 4,
    name: "Cold Coffee",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c"
  }
];

// GET foods
router.get("/", (req, res) => {
  res.json(foods);
});

module.exports = router;
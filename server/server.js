const express = require("express");
const cors = require("cors");

const pool = require("./db");
const foodRoutes = require("./routes/foodRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");
const galleryRoutes = require("./routes/galleryRoutes");

const app = express();

app.use(cors());
app.use(express.json({ limit: "12mb" }));

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Lakeside Cafe Backend Running");
});

app.use("/api/foods", foodRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/gallery", galleryRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

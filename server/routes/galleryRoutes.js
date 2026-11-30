const express = require("express");
const fs = require("fs/promises");
const path = require("path");
const jwt = require("jsonwebtoken");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "lakeside_cafe_secret";
const galleryPath = path.join(__dirname, "..", "data", "gallery.json");
function authenticateToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Access token required" });
  jwt.verify(token, JWT_SECRET, (error, user) => {
    if (error) return res.status(403).json({ error: "Invalid or expired token" });
    req.user = user;
    next();
  });
}

async function readGallery() {
  try {
    const content = await fs.readFile(galleryPath, "utf8");
    const gallery = JSON.parse(content);
    return Array.isArray(gallery) ? gallery : [];
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return [];
  }
}

router.get("/", async (req, res) => {
  try {
    res.json({ gallery: await readGallery() });
  } catch (error) {
    console.error("Failed to read gallery:", error);
    res.status(500).json({ error: "Failed to load gallery" });
  }
});

router.put("/", authenticateToken, async (req, res) => {
  const { gallery } = req.body;
  if (!Array.isArray(gallery) || gallery.length > 30 || gallery.some((image) => typeof image !== "string" || image.length > 5_000_000)) {
    return res.status(400).json({ error: "Gallery must contain up to 30 valid images" });
  }

  try {
    await fs.mkdir(path.dirname(galleryPath), { recursive: true });
    await fs.writeFile(galleryPath, JSON.stringify(gallery), "utf8");
    res.json({ gallery });
  } catch (error) {
    console.error("Failed to save gallery:", error);
    res.status(500).json({ error: "Failed to save gallery" });
  }
});

module.exports = router;

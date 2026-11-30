const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../db");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "lakeside_cafe_secret";
const SALT_ROUNDS = 10;

// Register admin
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }

  try {
    const existing = await pool.query("SELECT id FROM admins WHERE username = $1", [username]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: "Username already exists" });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const { rows } = await pool.query(
      "INSERT INTO admins (username, password_hash) VALUES ($1, $2) RETURNING id, username, created_at",
      [username, passwordHash]
    );

    res.status(201).json({
      message: "Admin registered successfully",
      admin: rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Registration failed" });
  }
});

// Login admin
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }

  try {
    const { rows } = await pool.query("SELECT * FROM admins WHERE username = $1", [username]);
    if (rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const admin = rows[0];
    const isMatch = await bcrypt.compare(password, admin.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { adminId: admin.id, username: admin.username },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.json({
      message: "Login successful",
      token,
      admin: { id: admin.id, username: admin.username }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Login failed" });
  }
});

// Verify token middleware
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

// Get current admin profile (protected)
router.get("/me", authenticateToken, async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, username, created_at FROM admins WHERE id = $1",
      [req.user.adminId]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Admin not found" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

// Change admin credentials (username and/or password) - protected
router.patch("/profile", authenticateToken, async (req, res) => {
  const { username, password } = req.body;
  const adminId = req.user.adminId;

  if (!username && !password) {
    return res.status(400).json({ error: "Username or password is required" });
  }

  try {
    const updates = [];
    const values = [];
    let paramIdx = 1;

    if (username) {
      // Check if username is already taken by another admin
      const existing = await pool.query("SELECT id FROM admins WHERE username = $1 AND id <> $2", [username, adminId]);
      if (existing.rows.length > 0) {
        return res.status(409).json({ error: "Username already taken" });
      }
      updates.push(`username = $${paramIdx++}`);
      values.push(username);
    }

    if (password) {
      const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
      updates.push(`password_hash = $${paramIdx++}`);
      values.push(passwordHash);
    }

    values.push(adminId);
    await pool.query(
      `UPDATE admins SET ${updates.join(", ")} WHERE id = $${paramIdx}`,
      values
    );

    res.json({ message: "Credentials updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update credentials" });
  }
});

module.exports = router;

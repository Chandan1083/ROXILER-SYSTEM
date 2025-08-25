// routes/authRoutes.js
import express from "express";
import bcrypt from "bcryptjs";
import db from "../config/db.js";

const router = express.Router();

// ===================== REGISTER =====================
router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql =
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, email, hashedPassword, role], (err, result) => {
      if (err) {
        console.error("Insert error:", err);
        return res.status(500).json({ message: "Database insert failed" });
      }

      const userId = result.insertId;

      // Example role-specific inserts

         if (role === "store") {
  const storeSql =
    "INSERT INTO storeowners (user_id, store_name) VALUES (?, ?)";
  db.query(storeSql, [userId, "My Store"], (err2) => {
    if (err2) {
      console.error("StoreOwner insert error:", err2);
    }
  });
} else if (role === "admin") {
  const adminSql =
    "INSERT INTO admins (user_id, permissions) VALUES (?, ?)";
  db.query(adminSql, [userId, "all"], (err3) => {
    if (err3) {
      console.error("Admin insert error:", err3);
    }
  });
}

      // if (role === "store") {
      //   const storeSql =
      //     "INSERT INTO storeowners (user_id, store_name) VALUES (?, ?)";
      //   db.query(storeSql, [userId, "My Store"], (err2) => {
      //     if (err2) console.error("StoreOwner insert error:", err2);
      //   });
      // } else if (role === "admin") {
      //   const adminSql =
      //     "INSERT INTO admins (user_id, permissions) VALUES (?, ?)";
      //   db.query(adminSql, [userId, "all"], (err3) => {
      //     if (err3) console.error("Admin insert error:", err3);
      //   });
      // }

      return res.status(201).json({ message: "User registered successfully" });
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ===================== LOGIN =====================
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const sql = "SELECT * FROM users WHERE email = ?";
    db.query(sql, [email], async (err, results) => {
      if (err) {
        console.error("Login query error:", err);
        return res.status(500).json({ message: "Database error" });
      }

      if (results.length === 0) {
        return res
          .status(400)
          .json({ message: "User not found, please register first" });
      }

      const user = results[0];
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({ message: "Invalid password" });
      }

      // ✅ Successful login
      return res.status(200).json({
        message: "Login successful",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ===================== TEST =====================
router.get("/test", (req, res) => {
  res.send("✅ Backend is working");
});

export default router;

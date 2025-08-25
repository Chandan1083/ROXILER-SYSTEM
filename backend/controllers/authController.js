import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../models/userModel.js";

export const registerUser = (req, res) => {
  const { name, email, password } = req.body;

  // Check if user already exists
  findUserByEmail(email, async (err, results) => {
    if (err) return res.status(500).json({ error: "DB error" });
    if (results.length > 0) return res.status(400).json({ error: "User already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    createUser(name, email, hashedPassword, (err) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json({ message: "User registered successfully" });
    });
  });
};

export const loginUser = (req, res) => {
  const { email, password } = req.body;

  findUserByEmail(email, async (err, results) => {
    if (err) return res.status(500).json({ error: "DB error" });
    if (results.length === 0) return res.status(400).json({ error: "User not found" });

    const user = results[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || "secretkey", {
      expiresIn: "1h",
    });

    res.json({ message: "Login successful", token });
  });
};
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getDB } from "../lib/db.js";

export async function login(req, res) {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.status(400).json({ error: "Name and password are required." });
  }

  try {
    const db = getDB();
    const [rows] = await db.query("SELECT * FROM users WHERE name = ?", [name]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "User not found." });
    }

    const user = rows[0];

    if (password !== user.password) {
      return res.status(401).json({ error: "Incorrect password." });
    }

    const token = jwt.sign({ userId: user.id, name: user.name }, process.env.JWT_SECRET, {
      expiresIn: "100d",
    });

    res.cookie("token", token, {
      maxAge: 100 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    const { password: _, ...userWithoutPassword } = user;

    return res.status(200).json({
      message: "Login successful",
      user: userWithoutPassword,
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
}

// ✅ LOGOUT
export async function logout(req, res) {
  res.clearCookie("token");
  return res.status(200).json({ message: "Logout successful" });
}

import express from "express";
import { login, logout } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/login", login);
router.post("/logout", logout);

// ✅ Protected route
router.get("/profile", requireAuth, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user, // contains userId and name from JWT
  });
});

export default router;

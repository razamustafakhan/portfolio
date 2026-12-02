import express from "express";

import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/dashboard", protect, adminOnly, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the admin dashboard",
    admin: {
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

export default router;

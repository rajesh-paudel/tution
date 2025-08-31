import express from "express";
import Class from "../models/Class.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const router = express.Router();

// Middleware for auth
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

// Teacher creates class
router.post("/", auth, async (req, res) => {
  if (req.user.role !== "teacher")
    return res.status(403).json({ error: "Only teachers can create classes" });
  const newClass = await Class.create({ ...req.body, teacher: req.user.id });
  res.json(newClass);
});

// Student searches classes
router.get("/", async (req, res) => {
  const { q } = req.query;
  const classes = await Class.find(
    q ? { title: { $regex: q, $options: "i" } } : {}
  ).populate("teacher", "name email");
  res.json(classes);
});

export default router;

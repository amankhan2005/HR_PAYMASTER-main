 const express = require("express");
require("dotenv").config();
const Query = require("../models/query");
const router = express.Router();

// ---------------- Admin Auth Middleware ----------------
function adminAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ msg: "Unauthorized: No token provided" });
  }

  const token = authHeader.split(" ")[1];

  if (token === process.env.ADMIN_PASSWORD) {
    next();
  } else {
    return res.status(403).json({ msg: "Forbidden: Invalid token" });
  }
}

// ---------------- Admin Login Route ----------------
router.post("/adminlogin", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      return res.status(200).json({ msg: "Login successful", token: password });
    } else {
      return res.status(401).json({ msg: "Invalid Email or Password" });
    }
  } catch (error) {
    return res.status(500).json({ msg: "Internal Server Error" });
  }
});

// ---------------- Admin-only Routes ----------------
router.get("/getallpen", adminAuth, async (req, res) => {
  try {
    const penquery = await Query.find({ status: "pen" });
    res.json(penquery);
  } catch (error) {
    res.status(500).json({ message: "Error fetching pending queries" });
  }
});

router.get("/getallpro", adminAuth, async (req, res) => {
  try {
    const proquery = await Query.find({ status: "pro" });
    res.json(proquery);
  } catch (error) {
    res.status(500).json({ message: "Error fetching processing queries" });
  }
});

router.get("/getallcomp", adminAuth, async (req, res) => {
  try {
    const compquery = await Query.find({ status: "com" });
    res.json(compquery);
  } catch (error) {
    res.status(500).json({ message: "Error fetching completed queries" });
  }
});

router.get("/changetopro/:id", adminAuth, async (req, res) => {
  try {
    const query = await Query.findByIdAndUpdate(
      req.params.id,
      { status: "pro" },
      { new: true }
    );
    res.json({ query, success: true });
  } catch (error) {
    res.status(500).json({ message: "Error updating query status" });
  }
});

router.get("/changetocomp/:id", adminAuth, async (req, res) => {
  try {
    const query = await Query.findByIdAndUpdate(
      req.params.id,
      { status: "com" },
      { new: true }
    );
    res.json({ query, success: true });
  } catch (error) {
    res.status(500).json({ message: "Error updating query status" });
  }
});

router.get("/getquerycounts", adminAuth, async (req, res) => {
  try {
    const pendingCount = await Query.countDocuments({ status: "pen" });
    const processingCount = await Query.countDocuments({ status: "pro" });
    const completedCount = await Query.countDocuments({ status: "com" });

    res.json({ pendingCount, processingCount, completedCount });
  } catch (error) {
    res.status(500).json({ message: "Error fetching query counts" });
  }
});

module.exports = router;

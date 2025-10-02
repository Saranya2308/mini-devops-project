const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Hello DevOps Engineer 🚀" });
});

router.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

module.exports = router;

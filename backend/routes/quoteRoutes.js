const express = require("express");
const axios = require("axios");
const router = express.Router();

// Using ZenQuotes free API
router.get("/", async (req, res) => {
  try {
    const response = await axios.get("https://zenquotes.io/api/random");
    const quote = response.data[0];
    res.json({ text: quote.q, author: quote.a });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch quote" });
  }
});

module.exports = router;

const express = require("express");
const axios = require("axios");
const router = express.Router();

const API_KEY = "YOUR_OPENWEATHER_API_KEY"; // 🔑 put your key here
const CITY = "London";

router.get("/", async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric`
    );
    const data = response.data;
    res.json({
      city: data.name,
      temperature: data.main.temp,
      condition: data.weather[0].description,
      icon: data.weather[0].icon
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

module.exports = router;

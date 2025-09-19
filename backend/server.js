const express = require("express");
const cors = require("cors");
const profileRoutes = require("./routes/profileRoutes");
const noteRoutes = require("./routes/noteRoutes");
const quoteRoutes = require("./routes/quoteRoutes");
const weatherRoutes = require("./routes/weatherRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/profile", profileRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/quote", quoteRoutes);
app.use("/api/weather", weatherRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});

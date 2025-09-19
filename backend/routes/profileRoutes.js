const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const profilePath = path.join(__dirname, "../data/profile.json");

router.get("/", (req, res) => {
  const profile = JSON.parse(fs.readFileSync(profilePath, "utf8"));
  res.json(profile);
});

router.put("/", (req, res) => {
  const profile = JSON.parse(fs.readFileSync(profilePath, "utf8"));
  profile.bio = req.body.bio;
  fs.writeFileSync(profilePath, JSON.stringify(profile, null, 2));
  res.json(profile);
});

module.exports = router;

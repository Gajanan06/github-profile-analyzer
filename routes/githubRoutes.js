const express = require("express");

const router = express.Router();

const {
  analyzeProfile,
} = require("../controllers/githubController");

router.post("/github/:username", analyzeProfile);

module.exports = router;
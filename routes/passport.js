const express = require("express");
const multer = require("multer");
const { analysePassport } = require("../utils/passport-ai");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post("/analyse", upload.single("passport"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: "Passport image required",
      });
    }

    const result = await analysePassport(req.file.buffer);

    console.log("RAW AI RESPONSE:");
    console.log(result);

    const cleaned = result
      .replace("```json", "")
      .replace("```", "")
      .trim();

    const passportData = JSON.parse(cleaned);

    return res.json({
      success: true,
      data: passportData,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      error: "Passport analysis failed",
      details: error.message,
    });
  }
});

module.exports = router;
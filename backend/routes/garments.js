const express = require("express");
const { v4: uuidv4 } = require("uuid");
const upload = require("../middleware/upload");
const { classify } = require("../services/classifier");
const { garments } = require("../db/store");

const router = express.Router();

// POST /upload — accept image, classify, persist
router.post("/upload", upload.single("image"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No image file provided." });
  }

  try {
    const classification = await classify(req.file.path);

    const garment = {
      id: uuidv4(),
      image_url: `/uploads/${req.file.filename}`,
      ...classification,
      created_at: new Date().toISOString(),
    };

    garments.push(garment);
    return res.status(201).json(garment);
  } catch (err) {
    return res.status(500).json({ error: "Classification failed.", detail: err.message });
  }
});

// GET /garments — return all garments, newest first
router.get("/garments", (_req, res) => {
  const sorted = [...garments].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );
  res.json(sorted);
});

// PATCH /garments/:id — manually override classification fields
router.patch("/garments/:id", (req, res) => {
  const garment = garments.find((g) => g.id === req.params.id);
  if (!garment) {
    return res.status(404).json({ error: "Garment not found." });
  }

  const allowed = ["type", "damage", "material", "complexity"];
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) {
      garment[field] = req.body[field];
    }
  });

  return res.json(garment);
});

module.exports = router;

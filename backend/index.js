const express = require("express");
const cors = require("cors");
const path = require("path");

const garmentRoutes = require("./routes/garments");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Serve uploaded images as static files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/", garmentRoutes);

// Global error handler for multer and other middleware errors
app.use((err, _req, res, _next) => {
  console.error(err.message);
  res.status(400).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`GarmentLens backend running on http://localhost:${PORT}`);
});

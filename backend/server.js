const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const foodRoutes = require("./routes/foodRoutes");
const mealRoutes = require("./routes/mealRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

// =========================
// Middleware
// =========================

app.use(cors());
app.use(express.json());

// =========================
// MongoDB Connection
// =========================

mongoose
.connect(process.env.MONGO_URI)
.then(() => {
console.log("MongoDB Connected");
})
.catch((error) => {
console.error(
"MongoDB Connection Error:",
error.message
);
});

// =========================
// Food API Routes
// =========================

app.use("/api/foods", foodRoutes);

// =========================
// Meal API Routes
// =========================

app.use("/api/meals", mealRoutes);

// =========================
// Test Route
// =========================

app.get("/", (req, res) => {
res.send("NutriTrack Backend is Running!");
});

// =========================
// Start Server
// =========================

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});

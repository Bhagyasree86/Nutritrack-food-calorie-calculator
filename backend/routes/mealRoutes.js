const express = require("express");
const Meal = require("../models/Meal");

const router = express.Router();

/* ================================
   ADD MEAL
================================ */

router.post("/", async (req, res) => {
  try {
    const meal = new Meal(req.body);

    const savedMeal = await meal.save();

    res.status(201).json(savedMeal);
  } catch (error) {
    console.error("Save Meal Error:", error);

    res.status(500).json({
      message: "Failed to save meal",
      error: error.message,
    });
  }
});


/* ================================
   GET ALL MEAL HISTORY
================================ */

router.get("/history", async (req, res) => {
  try {
    const meals = await Meal.find()
      .sort({ date: -1 });

    res.json(meals);
  } catch (error) {
    console.error(
      "Fetch Meal History Error:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch meal history",
      error: error.message,
    });
  }
});


/* ================================
   GET TODAY'S MEALS
================================ */

router.get("/", async (req, res) => {
  try {
    const startOfDay = new Date();

    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();

    endOfDay.setHours(23, 59, 59, 999);

    const meals = await Meal.find({
      date: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
    }).sort({ date: -1 });

    res.json(meals);
  } catch (error) {
    console.error("Fetch Meals Error:", error);

    res.status(500).json({
      message: "Failed to fetch today's meals",
      error: error.message,
    });
  }
});


/* ================================
   DELETE TODAY'S MEALS
================================ */

router.delete("/", async (req, res) => {
  try {
    const startOfDay = new Date();

    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();

    endOfDay.setHours(23, 59, 59, 999);

    const result = await Meal.deleteMany({
      date: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
    });

    res.json({
      message: "Today's meals deleted successfully",
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error(
      "Delete Today's Meals Error:",
      error
    );

    res.status(500).json({
      message: "Failed to delete today's meals",
      error: error.message,
    });
  }
});


/* ================================
   DELETE ONE MEAL
================================ */

router.delete("/:id", async (req, res) => {
  try {
    const deletedMeal =
      await Meal.findByIdAndDelete(
        req.params.id
      );

    if (!deletedMeal) {
      return res.status(404).json({
        message: "Meal not found",
      });
    }

    res.json({
      message: "Meal deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete Meal Error:",
      error
    );

    res.status(500).json({
      message: "Failed to delete meal",
      error: error.message,
    });
  }
});


module.exports = router;
const mongoose = require("mongoose");
require("dotenv").config();

const Food = require("../models/Food");

const foodData = [
  {
    name: "Rice",
    calories: 130,
    carbs: 28,
    protein: 2.7,
    fat: 0.3,
    fiber: 0.4,
  },
  {
    name: "Chapati",
    calories: 297,
    carbs: 55,
    protein: 11,
    fat: 4,
    fiber: 11,
  },
  {
    name: "Egg",
    calories: 155,
    carbs: 1.1,
    protein: 13,
    fat: 11,
    fiber: 0,
  },
  {
    name: "Apple",
    calories: 52,
    carbs: 14,
    protein: 0.3,
    fat: 0.2,
    fiber: 2.4,
  },
  {
    name: "Banana",
    calories: 89,
    carbs: 23,
    protein: 1.1,
    fat: 0.3,
    fiber: 2.6,
  },
  {
    name: "Milk",
    calories: 61,
    carbs: 4.8,
    protein: 3.2,
    fat: 3.3,
    fiber: 0,
  },
  {
    name: "Chicken",
    calories: 239,
    carbs: 0,
    protein: 27,
    fat: 14,
    fiber: 0,
  },
  {
    name: "Dal",
    calories: 116,
    carbs: 20,
    protein: 9,
    fat: 0.4,
    fiber: 7.9,
  },
  {
    name: "Potato",
    calories: 77,
    carbs: 17,
    protein: 2,
    fat: 0.1,
    fiber: 2.2,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await Food.deleteMany();

    await Food.insertMany(foodData);

    console.log("Food data inserted successfully");

    await mongoose.connection.close();

    console.log("Database connection closed");
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

seedDatabase();
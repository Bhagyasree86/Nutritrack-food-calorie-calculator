const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema(
{
foodId: {
type: mongoose.Schema.Types.ObjectId,
ref: "Food",
required: true,
},

name: {
  type: String,
  required: true,
},

quantity: {
  type: Number,
  required: true,
},

calories: {
  type: Number,
  required: true,
},

carbs: {
  type: Number,
  required: true,
},

protein: {
  type: Number,
  required: true,
},

fat: {
  type: Number,
  required: true,
},

fiber: {
  type: Number,
  required: true,
},

date: {
  type: Date,
  default: Date.now,
},


},
{
timestamps: true,
}
);

const Meal = mongoose.model("Meal", mealSchema);

module.exports = Meal;

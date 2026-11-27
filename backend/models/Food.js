const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
{
name: {
type: String,
required: true,
unique: true,
trim: true,
},

category: {
  type: String,
  required: true,
  trim: true,
},

servingSize: {
  type: String,
  default: "100 g",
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

sugar: {
  type: Number,
  default: 0,
},

sodium: {
  type: Number,
  default: 0,
},

},
{
timestamps: true,
}
);

const Food = mongoose.model("Food", foodSchema);

module.exports = Food;
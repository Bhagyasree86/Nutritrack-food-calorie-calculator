const mongoose = require("mongoose");
require("dotenv").config();

const Food = require("./models/Food");

const foods = [
  // =========================
  // GRAINS & CEREALS
  // =========================

  {
    name: "White Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 130,
    carbs: 28,
    protein: 2.7,
    fat: 0.3,
    fiber: 0.4,
    sugar: 0.1,
    sodium: 1,
  },
  {
    name: "Brown Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 123,
    carbs: 25.6,
    protein: 2.7,
    fat: 1,
    fiber: 1.6,
    sugar: 0.2,
    sodium: 1,
  },
  {
    name: "Basmati Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 130,
    carbs: 28,
    protein: 2.7,
    fat: 0.3,
    fiber: 0.4,
    sugar: 0.1,
    sodium: 1,
  },
  {
    name: "Sona Masuri Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 130,
    carbs: 28,
    protein: 2.7,
    fat: 0.3,
    fiber: 0.4,
    sugar: 0.1,
    sodium: 1,
  },
  {
    name: "Parboiled Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 123,
    carbs: 27.1,
    protein: 2.9,
    fat: 0.4,
    fiber: 0.9,
    sugar: 0.1,
    sodium: 1,
  },
  {
    name: "Red Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 111,
    carbs: 23,
    protein: 2.3,
    fat: 0.8,
    fiber: 1.8,
    sugar: 0.4,
    sodium: 4,
  },
  {
    name: "Black Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 145,
    carbs: 34,
    protein: 2.7,
    fat: 0.5,
    fiber: 0.8,
    sugar: 0.3,
    sodium: 4,
  },
  {
    name: "Jeera Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 150,
    carbs: 27,
    protein: 3,
    fat: 3,
    fiber: 1,
    sugar: 0.5,
    sodium: 180,
  },
  {
    name: "Lemon Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 175,
    carbs: 30,
    protein: 3,
    fat: 5,
    fiber: 1.5,
    sugar: 1,
    sodium: 220,
  },
  {
    name: "Tomato Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 165,
    carbs: 29,
    protein: 3,
    fat: 4,
    fiber: 1.5,
    sugar: 2,
    sodium: 200,
  },
  {
    name: "Coconut Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 190,
    carbs: 28,
    protein: 3,
    fat: 7,
    fiber: 2,
    sugar: 1,
    sodium: 170,
  },
  {
    name: "Mango Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 170,
    carbs: 30,
    protein: 3,
    fat: 4,
    fiber: 1.5,
    sugar: 2,
    sodium: 180,
  },
  {
    name: "Tamarind Rice",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 180,
    carbs: 31,
    protein: 3,
    fat: 5,
    fiber: 2,
    sugar: 2,
    sodium: 230,
  },
  {
    name: "Vegetable Pulao",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 150,
    carbs: 25,
    protein: 3,
    fat: 4,
    fiber: 2,
    sugar: 2,
    sodium: 190,
  },
  {
    name: "Peas Pulao",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 160,
    carbs: 27,
    protein: 4,
    fat: 4,
    fiber: 2,
    sugar: 2,
    sodium: 180,
  },
  {
    name: "Poha",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 158,
    carbs: 23,
    protein: 3,
    fat: 5,
    fiber: 1.5,
    sugar: 1,
    sodium: 170,
  },
  {
    name: "Vegetable Poha",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 150,
    carbs: 22,
    protein: 3,
    fat: 5,
    fiber: 2,
    sugar: 2,
    sodium: 180,
  },
  {
    name: "Oats",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 389,
    carbs: 66,
    protein: 17,
    fat: 7,
    fiber: 10,
    sugar: 1,
    sodium: 2,
  },
  {
    name: "Dalia",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 342,
    carbs: 76,
    protein: 12,
    fat: 1.5,
    fiber: 10,
    sugar: 0.5,
    sodium: 5,
  },
  {
    name: "Cornflakes",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 357,
    carbs: 84,
    protein: 7,
    fat: 0.4,
    fiber: 3,
    sugar: 8,
    sodium: 729,
  },
  {
    name: "Muesli",
    category: "Grains & Cereals",
    servingSize: "100 g",
    calories: 350,
    carbs: 65,
    protein: 10,
    fat: 7,
    fiber: 8,
    sugar: 12,
    sodium: 100,
  },

  // =========================
  // MILLETS
  // =========================

  {
    name: "Ragi",
    category: "Millets",
    servingSize: "100 g",
    calories: 336,
    carbs: 72,
    protein: 7.3,
    fat: 1.3,
    fiber: 3.6,
    sugar: 0.6,
    sodium: 11,
  },
  {
    name: "Ragi Mudde",
    category: "Millets",
    servingSize: "100 g",
    calories: 120,
    carbs: 25,
    protein: 3,
    fat: 1,
    fiber: 2,
    sugar: 0.5,
    sodium: 20,
  },
  {
    name: "Ragi Dosa",
    category: "Millets",
    servingSize: "1 dosa",
    calories: 120,
    carbs: 20,
    protein: 3,
    fat: 3,
    fiber: 2,
    sugar: 0.5,
    sodium: 120,
  },
  {
    name: "Ragi Idli",
    category: "Millets",
    servingSize: "2 pieces",
    calories: 110,
    carbs: 20,
    protein: 4,
    fat: 1,
    fiber: 2,
    sugar: 0.5,
    sodium: 100,
  },
  {
    name: "Ragi Rotti",
    category: "Millets",
    servingSize: "1 piece",
    calories: 180,
    carbs: 30,
    protein: 4,
    fat: 5,
    fiber: 3,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Jowar",
    category: "Millets",
    servingSize: "100 g",
    calories: 329,
    carbs: 72,
    protein: 11,
    fat: 3,
    fiber: 6.7,
    sugar: 2,
    sodium: 2,
  },
  {
    name: "Jowar Roti",
    category: "Millets",
    servingSize: "1 piece",
    calories: 120,
    carbs: 22,
    protein: 3,
    fat: 2,
    fiber: 3,
    sugar: 0.5,
    sodium: 10,
  },
  {
    name: "Bajra",
    category: "Millets",
    servingSize: "100 g",
    calories: 378,
    carbs: 67,
    protein: 11,
    fat: 5,
    fiber: 8,
    sugar: 1.5,
    sodium: 5,
  },
  {
    name: "Bajra Roti",
    category: "Millets",
    servingSize: "1 piece",
    calories: 120,
    carbs: 22,
    protein: 3,
    fat: 2,
    fiber: 2.5,
    sugar: 0.5,
    sodium: 10,
  },
  {
    name: "Foxtail Millet",
    category: "Millets",
    servingSize: "100 g",
    calories: 331,
    carbs: 60,
    protein: 12,
    fat: 4,
    fiber: 8,
    sugar: 1,
    sodium: 4,
  },
  {
    name: "Foxtail Millet Upma",
    category: "Millets",
    servingSize: "100 g",
    calories: 145,
    carbs: 24,
    protein: 4,
    fat: 4,
    fiber: 3,
    sugar: 2,
    sodium: 170,
  },
  {
    name: "Little Millet",
    category: "Millets",
    servingSize: "100 g",
    calories: 341,
    carbs: 67,
    protein: 9,
    fat: 4,
    fiber: 7,
    sugar: 1,
    sodium: 5,
  },
  {
    name: "Kodo Millet",
    category: "Millets",
    servingSize: "100 g",
    calories: 353,
    carbs: 65,
    protein: 9,
    fat: 3,
    fiber: 9,
    sugar: 1,
    sodium: 4,
  },

  // =========================
  // SOUTH INDIAN
  // =========================

  {
    name: "Idli",
    category: "South Indian",
    servingSize: "2 pieces",
    calories: 116,
    carbs: 24,
    protein: 4,
    fat: 0.5,
    fiber: 1,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Rava Idli",
    category: "South Indian",
    servingSize: "2 pieces",
    calories: 150,
    carbs: 25,
    protein: 5,
    fat: 4,
    fiber: 1,
    sugar: 1,
    sodium: 250,
  },
  {
    name: "Plain Dosa",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 168,
    carbs: 28,
    protein: 4,
    fat: 4,
    fiber: 1,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Masala Dosa",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 250,
    carbs: 40,
    protein: 6,
    fat: 8,
    fiber: 2,
    sugar: 2,
    sodium: 400,
  },
  {
    name: "Pesarattu",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 165,
    carbs: 25,
    protein: 7,
    fat: 4,
    fiber: 3,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Medu Vada",
    category: "South Indian",
    servingSize: "2 pieces",
    calories: 280,
    carbs: 30,
    protein: 8,
    fat: 14,
    fiber: 4,
    sugar: 1,
    sodium: 300,
  },
  {
    name: "Ven Pongal",
    category: "South Indian",
    servingSize: "100 g",
    calories: 175,
    carbs: 27,
    protein: 5,
    fat: 5,
    fiber: 2,
    sugar: 1,
    sodium: 220,
  },
  {
    name: "Pulihora",
    category: "South Indian",
    servingSize: "100 g",
    calories: 180,
    carbs: 31,
    protein: 3,
    fat: 5,
    fiber: 2,
    sugar: 2,
    sodium: 230,
  },
  {
    name: "Gongura Rice",
    category: "South Indian",
    servingSize: "100 g",
    calories: 175,
    carbs: 29,
    protein: 3,
    fat: 5,
    fiber: 2,
    sugar: 1,
    sodium: 210,
  },
  {
    name: "Curd Rice",
    category: "South Indian",
    servingSize: "100 g",
    calories: 140,
    carbs: 22,
    protein: 4,
    fat: 4,
    fiber: 0.5,
    sugar: 2,
    sodium: 120,
  },
  {
    name: "Punugulu",
    category: "South Indian",
    servingSize: "100 g",
    calories: 260,
    carbs: 35,
    protein: 7,
    fat: 10,
    fiber: 3,
    sugar: 1,
    sodium: 280,
  },
  {
    name: "Garelu",
    category: "South Indian",
    servingSize: "2 pieces",
    calories: 280,
    carbs: 30,
    protein: 8,
    fat: 14,
    fiber: 4,
    sugar: 1,
    sodium: 300,
  },
  {
    name: "Upma",
    category: "South Indian",
    servingSize: "100 g",
    calories: 150,
    carbs: 24,
    protein: 4,
    fat: 4,
    fiber: 2,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Vegetable Uttapam",
    category: "South Indian",
    servingSize: "1 piece",
    calories: 190,
    carbs: 30,
    protein: 5,
    fat: 5,
    fiber: 2,
    sugar: 2,
    sodium: 250,
  },
  {
    name: "Appam",
    category: "South Indian",
    servingSize: "1 piece",
    calories: 120,
    carbs: 22,
    protein: 2,
    fat: 3,
    fiber: 1,
    sugar: 1,
    sodium: 80,
  },
  {
    name: "Idiyappam",
    category: "South Indian",
    servingSize: "100 g",
    calories: 160,
    carbs: 35,
    protein: 3,
    fat: 1,
    fiber: 1,
    sugar: 0.5,
    sodium: 20,
  },
  {
    name: "Kuzhi Paniyaram",
    category: "South Indian",
    servingSize: "100 g",
    calories: 180,
    carbs: 28,
    protein: 5,
    fat: 5,
    fiber: 2,
    sugar: 1,
    sodium: 220,
  },
  {
    name: "Bisibele Bath",
    category: "South Indian",
    servingSize: "100 g",
    calories: 160,
    carbs: 27,
    protein: 5,
    fat: 4,
    fiber: 3,
    sugar: 2,
    sodium: 230,
  },

  // =========================
  // FRUITS
  // =========================

  {
    name: "Apple",
    category: "Fruits",
    servingSize: "100 g",
    calories: 52,
    carbs: 14,
    protein: 0.3,
    fat: 0.2,
    fiber: 2.4,
    sugar: 10,
    sodium: 1,
  },
  {
    name: "Banana",
    category: "Fruits",
    servingSize: "100 g",
    calories: 89,
    carbs: 23,
    protein: 1.1,
    fat: 0.3,
    fiber: 2.6,
    sugar: 12,
    sodium: 1,
  },
  {
    name: "Mango",
    category: "Fruits",
    servingSize: "100 g",
    calories: 60,
    carbs: 15,
    protein: 0.8,
    fat: 0.4,
    fiber: 1.6,
    sugar: 14,
    sodium: 1,
  },
  {
    name: "Orange",
    category: "Fruits",
    servingSize: "100 g",
    calories: 47,
    carbs: 12,
    protein: 0.9,
    fat: 0.1,
    fiber: 2.4,
    sugar: 9,
    sodium: 0,
  },
  {
    name: "Papaya",
    category: "Fruits",
    servingSize: "100 g",
    calories: 43,
    carbs: 11,
    protein: 0.5,
    fat: 0.3,
    fiber: 1.7,
    sugar: 8,
    sodium: 8,
  },
  {
    name: "Guava",
    category: "Fruits",
    servingSize: "100 g",
    calories: 68,
    carbs: 14,
    protein: 2.6,
    fat: 1,
    fiber: 5.4,
    sugar: 9,
    sodium: 2,
  },
  {
    name: "Pomegranate",
    category: "Fruits",
    servingSize: "100 g",
    calories: 83,
    carbs: 19,
    protein: 1.7,
    fat: 1.2,
    fiber: 4,
    sugar: 14,
    sodium: 3,
  },
  {
    name: "Watermelon",
    category: "Fruits",
    servingSize: "100 g",
    calories: 30,
    carbs: 8,
    protein: 0.6,
    fat: 0.2,
    fiber: 0.4,
    sugar: 6,
    sodium: 1,
  },
  {
    name: "Pineapple",
    category: "Fruits",
    servingSize: "100 g",
    calories: 50,
    carbs: 13,
    protein: 0.5,
    fat: 0.1,
    fiber: 1.4,
    sugar: 10,
    sodium: 1,
  },
  {
    name: "Grapes",
    category: "Fruits",
    servingSize: "100 g",
    calories: 69,
    carbs: 18,
    protein: 0.7,
    fat: 0.2,
    fiber: 0.9,
    sugar: 16,
    sodium: 2,
  },
  {
    name: "Kiwi",
    category: "Fruits",
    servingSize: "100 g",
    calories: 61,
    carbs: 15,
    protein: 1.1,
    fat: 0.5,
    fiber: 3,
    sugar: 9,
    sodium: 3,
  },
  {
    name: "Strawberry",
    category: "Fruits",
    servingSize: "100 g",
    calories: 32,
    carbs: 8,
    protein: 0.7,
    fat: 0.3,
    fiber: 2,
    sugar: 5,
    sodium: 1,
  },

  // =========================
  // VEGETABLES
  // =========================

  {
    name: "Potato",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 77,
    carbs: 17,
    protein: 2,
    fat: 0.1,
    fiber: 2.2,
    sugar: 0.8,
    sodium: 6,
  },
  {
    name: "Sweet Potato",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 86,
    carbs: 20,
    protein: 1.6,
    fat: 0.1,
    fiber: 3,
    sugar: 4.2,
    sodium: 55,
  },
  {
    name: "Tomato",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 18,
    carbs: 3.9,
    protein: 0.9,
    fat: 0.2,
    fiber: 1.2,
    sugar: 2.6,
    sodium: 5,
  },
  {
    name: "Carrot",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 41,
    carbs: 10,
    protein: 0.9,
    fat: 0.2,
    fiber: 2.8,
    sugar: 4.7,
    sodium: 69,
  },
  {
    name: "Spinach",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 23,
    carbs: 3.6,
    protein: 2.9,
    fat: 0.4,
    fiber: 2.2,
    sugar: 0.4,
    sodium: 79,
  },
  {
    name: "Broccoli",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 34,
    carbs: 7,
    protein: 2.8,
    fat: 0.4,
    fiber: 2.6,
    sugar: 1.7,
    sodium: 33,
  },
  {
    name: "Cauliflower",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 25,
    carbs: 5,
    protein: 1.9,
    fat: 0.3,
    fiber: 2,
    sugar: 1.9,
    sodium: 30,
  },
  {
    name: "Cabbage",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 25,
    carbs: 6,
    protein: 1.3,
    fat: 0.1,
    fiber: 2.5,
    sugar: 3.2,
    sodium: 18,
  },
  {
    name: "Beetroot",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 43,
    carbs: 10,
    protein: 1.6,
    fat: 0.2,
    fiber: 2.8,
    sugar: 6.8,
    sodium: 78,
  },
  {
    name: "Cucumber",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 15,
    carbs: 3.6,
    protein: 0.7,
    fat: 0.1,
    fiber: 0.5,
    sugar: 1.7,
    sodium: 2,
  },
  {
    name: "Brinjal",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 25,
    carbs: 6,
    protein: 1,
    fat: 0.2,
    fiber: 3,
    sugar: 3.5,
    sodium: 2,
  },
  {
    name: "Lady Finger",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 33,
    carbs: 7,
    protein: 1.9,
    fat: 0.2,
    fiber: 3.2,
    sugar: 1.5,
    sodium: 7,
  },

  // =========================
  // PULSES & LEGUMES
  // =========================

  {
    name: "Toor Dal",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 343,
    carbs: 63,
    protein: 22,
    fat: 1.7,
    fiber: 15,
    sugar: 2,
    sodium: 17,
  },
  {
    name: "Moong Dal",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 347,
    carbs: 63,
    protein: 24,
    fat: 1.2,
    fiber: 16,
    sugar: 6,
    sodium: 15,
  },
  {
    name: "Masoor Dal",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 352,
    carbs: 63,
    protein: 25,
    fat: 1.1,
    fiber: 11,
    sugar: 2,
    sodium: 6,
  },
  {
    name: "Chana Dal",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 364,
    carbs: 61,
    protein: 22,
    fat: 6,
    fiber: 11,
    sugar: 11,
    sodium: 24,
  },
  {
    name: "Urad Dal",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 341,
    carbs: 59,
    protein: 25,
    fat: 1.6,
    fiber: 18,
    sugar: 2,
    sodium: 38,
  },
  {
    name: "Chickpeas",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 364,
    carbs: 61,
    protein: 19,
    fat: 6,
    fiber: 17,
    sugar: 11,
    sodium: 24,
  },
  {
    name: "Rajma",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 333,
    carbs: 60,
    protein: 24,
    fat: 1,
    fiber: 25,
    sugar: 2,
    sodium: 24,
  },
  {
    name: "Green Gram",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 347,
    carbs: 63,
    protein: 24,
    fat: 1.2,
    fiber: 16,
    sugar: 7,
    sodium: 15,
  },
  {
    name: "Soybeans",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 446,
    carbs: 30,
    protein: 36,
    fat: 20,
    fiber: 9,
    sugar: 7,
    sodium: 2,
  },
  {
    name: "Horse Gram",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 321,
    carbs: 57,
    protein: 22,
    fat: 0.5,
    fiber: 5,
    sugar: 5,
    sodium: 20,
  },

  // =========================
  // DAIRY
  // =========================

  {
    name: "Whole Milk",
    category: "Dairy",
    servingSize: "100 ml",
    calories: 61,
    carbs: 4.8,
    protein: 3.2,
    fat: 3.3,
    fiber: 0,
    sugar: 5,
    sodium: 43,
  },
  {
    name: "Toned Milk",
    category: "Dairy",
    servingSize: "100 ml",
    calories: 58,
    carbs: 4.8,
    protein: 3,
    fat: 3,
    fiber: 0,
    sugar: 5,
    sodium: 42,
  },
  {
    name: "Curd",
    category: "Dairy",
    servingSize: "100 g",
    calories: 61,
    carbs: 4.7,
    protein: 3.5,
    fat: 3.3,
    fiber: 0,
    sugar: 4.7,
    sodium: 46,
  },
  {
    name: "Greek Yogurt",
    category: "Dairy",
    servingSize: "100 g",
    calories: 59,
    carbs: 3.6,
    protein: 10,
    fat: 0.4,
    fiber: 0,
    sugar: 3.2,
    sodium: 36,
  },
  {
    name: "Buttermilk",
    category: "Dairy",
    servingSize: "100 ml",
    calories: 40,
    carbs: 5,
    protein: 3.3,
    fat: 0.9,
    fiber: 0,
    sugar: 5,
    sodium: 105,
  },
  {
    name: "Paneer",
    category: "Dairy",
    servingSize: "100 g",
    calories: 265,
    carbs: 6,
    protein: 18,
    fat: 20,
    fiber: 0,
    sugar: 2,
    sodium: 22,
  },
  {
    name: "Low-Fat Paneer",
    category: "Dairy",
    servingSize: "100 g",
    calories: 145,
    carbs: 4,
    protein: 18,
    fat: 6,
    fiber: 0,
    sugar: 2,
    sodium: 20,
  },
  {
    name: "Butter",
    category: "Dairy",
    servingSize: "100 g",
    calories: 717,
    carbs: 0.1,
    protein: 0.9,
    fat: 81,
    fiber: 0,
    sugar: 0.1,
    sodium: 11,
  },
  {
    name: "Ghee",
    category: "Dairy",
    servingSize: "100 g",
    calories: 900,
    carbs: 0,
    protein: 0,
    fat: 100,
    fiber: 0,
    sugar: 0,
    sodium: 0,
  },

  // =========================
  // EGGS
  // =========================

  {
    name: "Boiled Egg",
    category: "Eggs",
    servingSize: "1 egg",
    calories: 78,
    carbs: 0.6,
    protein: 6.3,
    fat: 5.3,
    fiber: 0,
    sugar: 0.6,
    sodium: 62,
  },
  {
    name: "Fried Egg",
    category: "Eggs",
    servingSize: "1 egg",
    calories: 90,
    carbs: 0.4,
    protein: 6.3,
    fat: 7,
    fiber: 0,
    sugar: 0.2,
    sodium: 90,
  },
  {
    name: "Omelette",
    category: "Eggs",
    servingSize: "1 omelette",
    calories: 154,
    carbs: 1,
    protein: 10,
    fat: 12,
    fiber: 0,
    sugar: 0.5,
    sodium: 180,
  },
  {
    name: "Egg Bhurji",
    category: "Eggs",
    servingSize: "100 g",
    calories: 180,
    carbs: 3,
    protein: 12,
    fat: 13,
    fiber: 1,
    sugar: 2,
    sodium: 300,
  },

  // =========================
  // MEAT
  // =========================

  {
    name: "Chicken Breast",
    category: "Meat",
    servingSize: "100 g",
    calories: 165,
    carbs: 0,
    protein: 31,
    fat: 3.6,
    fiber: 0,
    sugar: 0,
    sodium: 74,
  },
  {
    name: "Chicken Curry",
    category: "Meat",
    servingSize: "100 g",
    calories: 190,
    carbs: 5,
    protein: 22,
    fat: 9,
    fiber: 1,
    sugar: 2,
    sodium: 380,
  },
  {
    name: "Andhra Chicken Curry",
    category: "Meat",
    servingSize: "100 g",
    calories: 210,
    carbs: 5,
    protein: 24,
    fat: 10,
    fiber: 1,
    sugar: 1,
    sodium: 420,
  },
  {
    name: "Chicken 65",
    category: "Meat",
    servingSize: "100 g",
    calories: 280,
    carbs: 12,
    protein: 22,
    fat: 16,
    fiber: 1,
    sugar: 1,
    sodium: 500,
  },
  {
    name: "Chicken Biryani",
    category: "Meat",
    servingSize: "100 g",
    calories: 200,
    carbs: 24,
    protein: 10,
    fat: 7,
    fiber: 1,
    sugar: 1,
    sodium: 350,
  },
  {
    name: "Chicken Tikka",
    category: "Meat",
    servingSize: "100 g",
    calories: 170,
    carbs: 4,
    protein: 25,
    fat: 6,
    fiber: 0.5,
    sugar: 1,
    sodium: 450,
  },
  {
    name: "Mutton Curry",
    category: "Meat",
    servingSize: "100 g",
    calories: 250,
    carbs: 4,
    protein: 20,
    fat: 17,
    fiber: 1,
    sugar: 1,
    sodium: 400,
  },

  // =========================
  // SEAFOOD
  // =========================

  {
    name: "Rohu Fish",
    category: "Seafood",
    servingSize: "100 g",
    calories: 97,
    carbs: 0,
    protein: 18,
    fat: 2.5,
    fiber: 0,
    sugar: 0,
    sodium: 65,
  },
  {
    name: "Pomfret",
    category: "Seafood",
    servingSize: "100 g",
    calories: 120,
    carbs: 0,
    protein: 20,
    fat: 4,
    fiber: 0,
    sugar: 0,
    sodium: 70,
  },
  {
    name: "Salmon",
    category: "Seafood",
    servingSize: "100 g",
    calories: 208,
    carbs: 0,
    protein: 20,
    fat: 13,
    fiber: 0,
    sugar: 0,
    sodium: 59,
  },
  {
    name: "Prawns",
    category: "Seafood",
    servingSize: "100 g",
    calories: 99,
    carbs: 0.2,
    protein: 24,
    fat: 0.3,
    fiber: 0,
    sugar: 0,
    sodium: 111,
  },
  {
    name: "Prawn Curry",
    category: "Seafood",
    servingSize: "100 g",
    calories: 170,
    carbs: 5,
    protein: 20,
    fat: 8,
    fiber: 1,
    sugar: 2,
    sodium: 450,
  },
  {
    name: "Chepala Pulusu",
    category: "Seafood",
    servingSize: "100 g",
    calories: 150,
    carbs: 5,
    protein: 18,
    fat: 6,
    fiber: 1,
    sugar: 2,
    sodium: 420,
  },

  // =========================
  // NUTS & SEEDS
  // =========================

  {
    name: "Almonds",
    category: "Nuts & Seeds",
    servingSize: "100 g",
    calories: 579,
    carbs: 22,
    protein: 21,
    fat: 50,
    fiber: 12.5,
    sugar: 4.4,
    sodium: 1,
  },
  {
    name: "Cashews",
    category: "Nuts & Seeds",
    servingSize: "100 g",
    calories: 553,
    carbs: 30,
    protein: 18,
    fat: 44,
    fiber: 3.3,
    sugar: 5.9,
    sodium: 12,
  },
  {
    name: "Walnuts",
    category: "Nuts & Seeds",
    servingSize: "100 g",
    calories: 654,
    carbs: 14,
    protein: 15,
    fat: 65,
    fiber: 6.7,
    sugar: 2.6,
    sodium: 2,
  },
  {
    name: "Peanuts",
    category: "Nuts & Seeds",
    servingSize: "100 g",
    calories: 567,
    carbs: 16,
    protein: 26,
    fat: 49,
    fiber: 9,
    sugar: 4,
    sodium: 18,
  },
  {
    name: "Pistachios",
    category: "Nuts & Seeds",
    servingSize: "100 g",
    calories: 562,
    carbs: 28,
    protein: 20,
    fat: 45,
    fiber: 10,
    sugar: 8,
    sodium: 1,
  },
  {
    name: "Chia Seeds",
    category: "Nuts & Seeds",
    servingSize: "100 g",
    calories: 486,
    carbs: 42,
    protein: 17,
    fat: 31,
    fiber: 34,
    sugar: 0,
    sodium: 16,
  },
  {
    name: "Flax Seeds",
    category: "Nuts & Seeds",
    servingSize: "100 g",
    calories: 534,
    carbs: 29,
    protein: 18,
    fat: 42,
    fiber: 27,
    sugar: 1.6,
    sodium: 30,
  },
  {
    name: "Pumpkin Seeds",
    category: "Nuts & Seeds",
    servingSize: "100 g",
    calories: 559,
    carbs: 11,
    protein: 30,
    fat: 49,
    fiber: 6,
    sugar: 1.4,
    sodium: 7,
  },

  // =========================
  // FAST FOOD
  // =========================

  {
    name: "Veg Burger",
    category: "Fast Food",
    servingSize: "1 burger",
    calories: 300,
    carbs: 40,
    protein: 10,
    fat: 12,
    fiber: 4,
    sugar: 6,
    sodium: 650,
  },
  {
    name: "Chicken Burger",
    category: "Fast Food",
    servingSize: "1 burger",
    calories: 450,
    carbs: 42,
    protein: 25,
    fat: 22,
    fiber: 2,
    sugar: 6,
    sodium: 900,
  },
  {
    name: "French Fries",
    category: "Fast Food",
    servingSize: "100 g",
    calories: 312,
    carbs: 41,
    protein: 3.4,
    fat: 15,
    fiber: 3.8,
    sugar: 0.3,
    sodium: 210,
  },
  {
    name: "Veg Pizza",
    category: "Fast Food",
    servingSize: "100 g",
    calories: 250,
    carbs: 30,
    protein: 11,
    fat: 10,
    fiber: 2,
    sugar: 3,
    sodium: 550,
  },
  {
    name: "Samosa",
    category: "Fast Food",
    servingSize: "1 piece",
    calories: 130,
    carbs: 18,
    protein: 3,
    fat: 5,
    fiber: 2,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Pani Puri",
    category: "Fast Food",
    servingSize: "6 pieces",
    calories: 180,
    carbs: 30,
    protein: 4,
    fat: 6,
    fiber: 2,
    sugar: 3,
    sodium: 400,
  },
  {
    name: "Pav Bhaji",
    category: "Fast Food",
    servingSize: "1 plate",
    calories: 400,
    carbs: 55,
    protein: 10,
    fat: 15,
    fiber: 6,
    sugar: 8,
    sodium: 700,
  },

  // =========================
  // INTERNATIONAL FOOD
  // =========================

  {
    name: "Spaghetti",
    category: "International Food",
    servingSize: "100 g",
    calories: 158,
    carbs: 31,
    protein: 5.8,
    fat: 0.9,
    fiber: 1.8,
    sugar: 0.6,
    sodium: 1,
  },
  {
    name: "Macaroni",
    category: "International Food",
    servingSize: "100 g",
    calories: 157,
    carbs: 31,
    protein: 5.3,
    fat: 0.9,
    fiber: 1.8,
    sugar: 0.6,
    sodium: 1,
  },
  {
    name: "Lasagna",
    category: "International Food",
    servingSize: "100 g",
    calories: 135,
    carbs: 16,
    protein: 7,
    fat: 5,
    fiber: 1.5,
    sugar: 3,
    sodium: 350,
  },
  {
    name: "Ramen",
    category: "International Food",
    servingSize: "1 bowl",
    calories: 400,
    carbs: 55,
    protein: 10,
    fat: 15,
    fiber: 3,
    sugar: 5,
    sodium: 1500,
  },
  {
    name: "Hummus",
    category: "International Food",
    servingSize: "100 g",
    calories: 166,
    carbs: 14,
    protein: 8,
    fat: 10,
    fiber: 6,
    sugar: 0.3,
    sodium: 379,
  },
  {
    name: "Falafel",
    category: "International Food",
    servingSize: "100 g",
    calories: 333,
    carbs: 32,
    protein: 13,
    fat: 17,
    fiber: 5,
    sugar: 2,
    sodium: 294,
  },

  // =========================
  // DESSERTS
  // =========================

  {
    name: "Gulab Jamun",
    category: "Desserts",
    servingSize: "2 pieces",
    calories: 300,
    carbs: 45,
    protein: 5,
    fat: 12,
    fiber: 1,
    sugar: 35,
    sodium: 100,
  },
  {
    name: "Rasgulla",
    category: "Desserts",
    servingSize: "2 pieces",
    calories: 180,
    carbs: 38,
    protein: 4,
    fat: 1,
    fiber: 0,
    sugar: 30,
    sodium: 60,
  },
  {
    name: "Jalebi",
    category: "Desserts",
    servingSize: "100 g",
    calories: 350,
    carbs: 80,
    protein: 2,
    fat: 5,
    fiber: 0.5,
    sugar: 65,
    sodium: 10,
  },
  {
    name: "Kaju Katli",
    category: "Desserts",
    servingSize: "100 g",
    calories: 480,
    carbs: 55,
    protein: 10,
    fat: 25,
    fiber: 2,
    sugar: 40,
    sodium: 20,
  },
  {
    name: "Mysore Pak",
    category: "Desserts",
    servingSize: "100 g",
    calories: 500,
    carbs: 50,
    protein: 7,
    fat: 30,
    fiber: 2,
    sugar: 35,
    sodium: 50,
  },
  {
    name: "Payasam",
    category: "Desserts",
    servingSize: "100 g",
    calories: 150,
    carbs: 25,
    protein: 4,
    fat: 4,
    fiber: 1,
    sugar: 18,
    sodium: 50,
  },
  {
    name: "Ariselu",
    category: "Desserts",
    servingSize: "1 piece",
    calories: 180,
    carbs: 30,
    protein: 2,
    fat: 6,
    fiber: 1,
    sugar: 15,
    sodium: 20,
  },
  {
    name: "Bobbatlu",
    category: "Desserts",
    servingSize: "1 piece",
    calories: 220,
    carbs: 35,
    protein: 5,
    fat: 7,
    fiber: 3,
    sugar: 15,
    sodium: 80,
  },
  {
    name: "Vanilla Ice Cream",
    category: "Desserts",
    servingSize: "100 g",
    calories: 207,
    carbs: 24,
    protein: 3.5,
    fat: 11,
    fiber: 0,
    sugar: 21,
    sodium: 80,
  },
  {
    name: "Chocolate Ice Cream",
    category: "Desserts",
    servingSize: "100 g",
    calories: 216,
    carbs: 28,
    protein: 3.8,
    fat: 11,
    fiber: 1.2,
    sugar: 24,
    sodium: 60,
  },

  // =========================
  // BEVERAGES
  // =========================

  {
    name: "Water",
    category: "Beverages",
    servingSize: "250 ml",
    calories: 0,
    carbs: 0,
    protein: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodium: 0,
  },
  {
    name: "Tender Coconut Water",
    category: "Beverages",
    servingSize: "250 ml",
    calories: 45,
    carbs: 9,
    protein: 2,
    fat: 0.5,
    fiber: 0,
    sugar: 6,
    sodium: 105,
  },
  {
    name: "Orange Juice",
    category: "Beverages",
    servingSize: "250 ml",
    calories: 112,
    carbs: 26,
    protein: 2,
    fat: 0.5,
    fiber: 0.5,
    sugar: 21,
    sodium: 2,
  },
  {
    name: "Mango Juice",
    category: "Beverages",
    servingSize: "250 ml",
    calories: 130,
    carbs: 32,
    protein: 1,
    fat: 0.3,
    fiber: 1,
    sugar: 28,
    sodium: 10,
  },
  {
    name: "Filter Coffee",
    category: "Beverages",
    servingSize: "150 ml",
    calories: 75,
    carbs: 8,
    protein: 3,
    fat: 3,
    fiber: 0,
    sugar: 7,
    sodium: 40,
  },
  {
    name: "Green Tea",
    category: "Beverages",
    servingSize: "250 ml",
    calories: 2,
    carbs: 0,
    protein: 0.2,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodium: 1,
  },
  {
    name: "Masala Tea",
    category: "Beverages",
    servingSize: "150 ml",
    calories: 75,
    carbs: 10,
    protein: 2,
    fat: 3,
    fiber: 0,
    sugar: 8,
    sodium: 35,
  },
  {
    name: "Buttermilk",
    category: "Beverages",
    servingSize: "250 ml",
    calories: 50,
    carbs: 6,
    protein: 4,
    fat: 1,
    fiber: 0,
    sugar: 5,
    sodium: 200,
  },
    // =========================
  // ADDITIONAL SOUTH INDIAN
  // =========================

  {
    name: "Set Dosa",
    category: "South Indian",
    servingSize: "2 pieces",
    calories: 210,
    carbs: 35,
    protein: 5,
    fat: 5,
    fiber: 2,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Rava Dosa",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 170,
    carbs: 28,
    protein: 4,
    fat: 5,
    fiber: 1,
    sugar: 1,
    sodium: 220,
  },
  {
    name: "Onion Dosa",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 190,
    carbs: 30,
    protein: 4,
    fat: 6,
    fiber: 2,
    sugar: 2,
    sodium: 240,
  },
  {
    name: "Tomato Dosa",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 180,
    carbs: 29,
    protein: 4,
    fat: 5,
    fiber: 2,
    sugar: 2,
    sodium: 230,
  },
  {
    name: "Podi Dosa",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 200,
    carbs: 30,
    protein: 5,
    fat: 7,
    fiber: 2,
    sugar: 1,
    sodium: 280,
  },
  {
    name: "Ghee Dosa",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 240,
    carbs: 29,
    protein: 4,
    fat: 11,
    fiber: 1,
    sugar: 1,
    sodium: 200,
  },
  {
    name: "Butter Dosa",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 250,
    carbs: 30,
    protein: 4,
    fat: 12,
    fiber: 1,
    sugar: 1,
    sodium: 230,
  },
  {
    name: "Paper Dosa",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 220,
    carbs: 35,
    protein: 5,
    fat: 6,
    fiber: 1,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Ghee Roast Dosa",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 280,
    carbs: 32,
    protein: 5,
    fat: 14,
    fiber: 1,
    sugar: 1,
    sodium: 230,
  },
  {
    name: "Cheese Dosa",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 310,
    carbs: 32,
    protein: 11,
    fat: 15,
    fiber: 1,
    sugar: 2,
    sodium: 450,
  },
  {
    name: "MLA Pesarattu",
    category: "South Indian",
    servingSize: "1 dosa",
    calories: 230,
    carbs: 30,
    protein: 9,
    fat: 8,
    fiber: 4,
    sugar: 2,
    sodium: 280,
  },
  {
    name: "Upma Pesarattu",
    category: "South Indian",
    servingSize: "1 serving",
    calories: 250,
    carbs: 38,
    protein: 8,
    fat: 7,
    fiber: 4,
    sugar: 2,
    sodium: 320,
  },
  {
    name: "Onion Uttapam",
    category: "South Indian",
    servingSize: "1 piece",
    calories: 190,
    carbs: 30,
    protein: 5,
    fat: 5,
    fiber: 2,
    sugar: 2,
    sodium: 240,
  },
  {
    name: "Tomato Uttapam",
    category: "South Indian",
    servingSize: "1 piece",
    calories: 185,
    carbs: 29,
    protein: 5,
    fat: 5,
    fiber: 2,
    sugar: 2,
    sodium: 230,
  },
  {
    name: "Plain Uttapam",
    category: "South Indian",
    servingSize: "1 piece",
    calories: 170,
    carbs: 28,
    protein: 5,
    fat: 4,
    fiber: 1,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Mini Idli",
    category: "South Indian",
    servingSize: "6 pieces",
    calories: 120,
    carbs: 24,
    protein: 4,
    fat: 0.5,
    fiber: 1,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Podi Idli",
    category: "South Indian",
    servingSize: "100 g",
    calories: 160,
    carbs: 27,
    protein: 5,
    fat: 4,
    fiber: 2,
    sugar: 1,
    sodium: 250,
  },
  {
    name: "Sambar Idli",
    category: "South Indian",
    servingSize: "2 idlis",
    calories: 145,
    carbs: 27,
    protein: 6,
    fat: 2,
    fiber: 3,
    sugar: 2,
    sodium: 350,
  },
  {
    name: "Thatte Idli",
    category: "South Indian",
    servingSize: "1 piece",
    calories: 150,
    carbs: 28,
    protein: 5,
    fat: 2,
    fiber: 1,
    sugar: 1,
    sodium: 190,
  },
  {
    name: "Kanchipuram Idli",
    category: "South Indian",
    servingSize: "1 piece",
    calories: 170,
    carbs: 25,
    protein: 5,
    fat: 6,
    fiber: 1,
    sugar: 1,
    sodium: 230,
  },
  {
    name: "Masala Vada",
    category: "South Indian",
    servingSize: "2 pieces",
    calories: 250,
    carbs: 28,
    protein: 8,
    fat: 12,
    fiber: 4,
    sugar: 2,
    sodium: 280,
  },
  {
    name: "Sambar Vada",
    category: "South Indian",
    servingSize: "2 pieces",
    calories: 300,
    carbs: 35,
    protein: 9,
    fat: 13,
    fiber: 5,
    sugar: 3,
    sodium: 450,
  },
  {
    name: "Dahi Vada",
    category: "South Indian",
    servingSize: "2 pieces",
    calories: 280,
    carbs: 32,
    protein: 9,
    fat: 12,
    fiber: 3,
    sugar: 5,
    sodium: 300,
  },
  {
    name: "Mysore Bonda",
    category: "South Indian",
    servingSize: "3 pieces",
    calories: 300,
    carbs: 35,
    protein: 7,
    fat: 15,
    fiber: 3,
    sugar: 1,
    sodium: 300,
  },
  {
    name: "Kara Paniyaram",
    category: "South Indian",
    servingSize: "100 g",
    calories: 190,
    carbs: 30,
    protein: 5,
    fat: 5,
    fiber: 2,
    sugar: 1,
    sodium: 250,
  },
  {
    name: "Sweet Paniyaram",
    category: "South Indian",
    servingSize: "100 g",
    calories: 230,
    carbs: 40,
    protein: 4,
    fat: 6,
    fiber: 2,
    sugar: 18,
    sodium: 100,
  },
  {
    name: "Sweet Pongal",
    category: "South Indian",
    servingSize: "100 g",
    calories: 190,
    carbs: 35,
    protein: 4,
    fat: 5,
    fiber: 2,
    sugar: 15,
    sodium: 60,
  },
  {
    name: "Sarkarai Pongal",
    category: "South Indian",
    servingSize: "100 g",
    calories: 195,
    carbs: 36,
    protein: 4,
    fat: 5,
    fiber: 2,
    sugar: 16,
    sodium: 55,
  },
  {
    name: "Vegetable Pongal",
    category: "South Indian",
    servingSize: "100 g",
    calories: 155,
    carbs: 25,
    protein: 5,
    fat: 4,
    fiber: 3,
    sugar: 2,
    sodium: 220,
  },
  {
    name: "Puliyogare",
    category: "South Indian",
    servingSize: "100 g",
    calories: 180,
    carbs: 31,
    protein: 3,
    fat: 5,
    fiber: 2,
    sugar: 2,
    sodium: 230,
  },
  {
    name: "Vangi Bath",
    category: "South Indian",
    servingSize: "100 g",
    calories: 170,
    carbs: 28,
    protein: 4,
    fat: 5,
    fiber: 3,
    sugar: 2,
    sodium: 220,
  },
  {
    name: "Sambar Rice",
    category: "South Indian",
    servingSize: "100 g",
    calories: 155,
    carbs: 27,
    protein: 5,
    fat: 3,
    fiber: 3,
    sugar: 2,
    sodium: 250,
  },
  {
    name: "Rasam Rice",
    category: "South Indian",
    servingSize: "100 g",
    calories: 125,
    carbs: 25,
    protein: 3,
    fat: 1,
    fiber: 1,
    sugar: 2,
    sodium: 280,
  },
  {
    name: "Bagara Rice",
    category: "South Indian",
    servingSize: "100 g",
    calories: 165,
    carbs: 28,
    protein: 3,
    fat: 4,
    fiber: 1,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Tomato Bath",
    category: "South Indian",
    servingSize: "100 g",
    calories: 160,
    carbs: 27,
    protein: 3,
    fat: 4,
    fiber: 2,
    sugar: 2,
    sodium: 200,
  },
  {
    name: "Coconut Bath",
    category: "South Indian",
    servingSize: "100 g",
    calories: 185,
    carbs: 28,
    protein: 3,
    fat: 7,
    fiber: 2,
    sugar: 1,
    sodium: 170,
  },
  {
    name: "Lemon Sevai",
    category: "South Indian",
    servingSize: "100 g",
    calories: 170,
    carbs: 29,
    protein: 4,
    fat: 4,
    fiber: 1,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Coconut Sevai",
    category: "South Indian",
    servingSize: "100 g",
    calories: 190,
    carbs: 29,
    protein: 3,
    fat: 6,
    fiber: 2,
    sugar: 1,
    sodium: 160,
  },
  {
    name: "Tomato Sevai",
    category: "South Indian",
    servingSize: "100 g",
    calories: 165,
    carbs: 29,
    protein: 4,
    fat: 4,
    fiber: 2,
    sugar: 2,
    sodium: 190,
  },
  {
    name: "Atukula Upma",
    category: "South Indian",
    servingSize: "100 g",
    calories: 155,
    carbs: 25,
    protein: 4,
    fat: 4,
    fiber: 2,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Sarvapindi",
    category: "South Indian",
    servingSize: "100 g",
    calories: 220,
    carbs: 30,
    protein: 5,
    fat: 9,
    fiber: 3,
    sugar: 2,
    sodium: 220,
  },
  {
    name: "Dibba Rotti",
    category: "South Indian",
    servingSize: "100 g",
    calories: 230,
    carbs: 34,
    protein: 6,
    fat: 7,
    fiber: 2,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Minapa Rotti",
    category: "South Indian",
    servingSize: "100 g",
    calories: 210,
    carbs: 30,
    protein: 7,
    fat: 6,
    fiber: 3,
    sugar: 1,
    sodium: 160,
  },

  // =========================
  // ANDHRA VEGETABLE DISHES
  // =========================

  {
    name: "Gutti Vankaya",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 150,
    carbs: 12,
    protein: 3,
    fat: 10,
    fiber: 4,
    sugar: 4,
    sodium: 300,
  },
  {
    name: "Bendakaya Fry",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 145,
    carbs: 12,
    protein: 3,
    fat: 9,
    fiber: 4,
    sugar: 3,
    sodium: 260,
  },
  {
    name: "Dondakaya Fry",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 130,
    carbs: 13,
    protein: 3,
    fat: 7,
    fiber: 4,
    sugar: 3,
    sodium: 230,
  },
  {
    name: "Aloo Fry",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 170,
    carbs: 23,
    protein: 3,
    fat: 7,
    fiber: 3,
    sugar: 1,
    sodium: 240,
  },
  {
    name: "Beerakaya Curry",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 95,
    carbs: 10,
    protein: 2,
    fat: 5,
    fiber: 3,
    sugar: 3,
    sodium: 220,
  },
  {
    name: "Sorakaya Curry",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 80,
    carbs: 9,
    protein: 2,
    fat: 4,
    fiber: 2,
    sugar: 3,
    sodium: 190,
  },
  {
    name: "Chikkudukaya Curry",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 110,
    carbs: 14,
    protein: 4,
    fat: 4,
    fiber: 4,
    sugar: 3,
    sodium: 200,
  },
  {
    name: "Drumstick Curry",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 100,
    carbs: 12,
    protein: 3,
    fat: 4,
    fiber: 3,
    sugar: 3,
    sodium: 210,
  },
  {
    name: "Avial",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 120,
    carbs: 10,
    protein: 3,
    fat: 7,
    fiber: 3,
    sugar: 3,
    sodium: 180,
  },
  {
    name: "Mixed Vegetable Curry",
    category: "Vegetables",
    servingSize: "100 g",
    calories: 110,
    carbs: 12,
    protein: 3,
    fat: 5,
    fiber: 3,
    sugar: 4,
    sodium: 220,
  },

  // =========================
  // ANDHRA PAPPU & LEGUMES
  // =========================

  {
    name: "Mudda Pappu",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 125,
    carbs: 18,
    protein: 7,
    fat: 3,
    fiber: 4,
    sugar: 1,
    sodium: 180,
  },
  {
    name: "Tomato Pappu",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 130,
    carbs: 18,
    protein: 7,
    fat: 3,
    fiber: 4,
    sugar: 2,
    sodium: 220,
  },
  {
    name: "Gongura Pappu",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 125,
    carbs: 17,
    protein: 7,
    fat: 3,
    fiber: 4,
    sugar: 1,
    sodium: 210,
  },
  {
    name: "Palak Pappu",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 120,
    carbs: 16,
    protein: 7,
    fat: 3,
    fiber: 4,
    sugar: 1,
    sodium: 190,
  },
  {
    name: "Mamidikaya Pappu",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 130,
    carbs: 19,
    protein: 7,
    fat: 3,
    fiber: 4,
    sugar: 2,
    sodium: 210,
  },
  {
    name: "Beerakaya Pappu",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 115,
    carbs: 16,
    protein: 7,
    fat: 3,
    fiber: 4,
    sugar: 2,
    sodium: 180,
  },
  {
    name: "Dal Tadka",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 140,
    carbs: 18,
    protein: 7,
    fat: 5,
    fiber: 4,
    sugar: 1,
    sodium: 300,
  },
  {
    name: "Dal Fry",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 135,
    carbs: 18,
    protein: 7,
    fat: 4,
    fiber: 4,
    sugar: 1,
    sodium: 280,
  },
  {
    name: "Chana Masala",
    category: "Pulses & Legumes",
    servingSize: "100 g",
    calories: 160,
    carbs: 22,
    protein: 8,
    fat: 5,
    fiber: 6,
    sugar: 3,
    sodium: 300,
  },

  // =========================
  // SOUTH INDIAN MEAT
  // =========================

  {
    name: "Gongura Chicken",
    category: "Meat",
    servingSize: "100 g",
    calories: 210,
    carbs: 5,
    protein: 24,
    fat: 10,
    fiber: 1,
    sugar: 1,
    sodium: 420,
  },
  {
    name: "Chicken Fry",
    category: "Meat",
    servingSize: "100 g",
    calories: 240,
    carbs: 6,
    protein: 23,
    fat: 14,
    fiber: 1,
    sugar: 1,
    sodium: 450,
  },
  {
    name: "Kodi Kura",
    category: "Meat",
    servingSize: "100 g",
    calories: 210,
    carbs: 5,
    protein: 23,
    fat: 11,
    fiber: 1,
    sugar: 2,
    sodium: 410,
  },
  {
    name: "Andhra Mutton Curry",
    category: "Meat",
    servingSize: "100 g",
    calories: 260,
    carbs: 5,
    protein: 20,
    fat: 18,
    fiber: 1,
    sugar: 1,
    sodium: 430,
  },
  {
    name: "Mutton Fry",
    category: "Meat",
    servingSize: "100 g",
    calories: 290,
    carbs: 4,
    protein: 21,
    fat: 21,
    fiber: 1,
    sugar: 1,
    sodium: 460,
  },

  // =========================
  // SOUTH INDIAN SEAFOOD
  // =========================

  {
    name: "Royyala Iguru",
    category: "Seafood",
    servingSize: "100 g",
    calories: 175,
    carbs: 5,
    protein: 20,
    fat: 8,
    fiber: 1,
    sugar: 2,
    sodium: 420,
  },
  {
    name: "Royyala Vepudu",
    category: "Seafood",
    servingSize: "100 g",
    calories: 220,
    carbs: 6,
    protein: 22,
    fat: 12,
    fiber: 1,
    sugar: 1,
    sodium: 450,
  },
  {
    name: "Fish Pulusu",
    category: "Seafood",
    servingSize: "100 g",
    calories: 145,
    carbs: 5,
    protein: 18,
    fat: 5,
    fiber: 1,
    sugar: 2,
    sodium: 400,
  },
  {
    name: "Fish Fry",
    category: "Seafood",
    servingSize: "100 g",
    calories: 220,
    carbs: 8,
    protein: 20,
    fat: 12,
    fiber: 1,
    sugar: 1,
    sodium: 450,
  },
  {
    name: "Prawn Fry",
    category: "Seafood",
    servingSize: "100 g",
    calories: 190,
    carbs: 5,
    protein: 23,
    fat: 9,
    fiber: 1,
    sugar: 1,
    sodium: 450,
  },

  // =========================
  // SOUTH INDIAN DESSERTS
  // =========================

  {
    name: "Poornam Boorelu",
    category: "Desserts",
    servingSize: "2 pieces",
    calories: 300,
    carbs: 45,
    protein: 6,
    fat: 10,
    fiber: 3,
    sugar: 20,
    sodium: 80,
  },
  {
    name: "Ariselu",
    category: "Desserts",
    servingSize: "1 piece",
    calories: 180,
    carbs: 30,
    protein: 2,
    fat: 6,
    fiber: 1,
    sugar: 15,
    sodium: 20,
  },
  {
    name: "Madatha Kaja",
    category: "Desserts",
    servingSize: "2 pieces",
    calories: 280,
    carbs: 40,
    protein: 4,
    fat: 12,
    fiber: 1,
    sugar: 25,
    sodium: 60,
  },
  {
    name: "Kajjikayalu",
    category: "Desserts",
    servingSize: "2 pieces",
    calories: 260,
    carbs: 38,
    protein: 5,
    fat: 10,
    fiber: 2,
    sugar: 18,
    sodium: 50,
  },
  {
    name: "Gavvalu",
    category: "Desserts",
    servingSize: "100 g",
    calories: 390,
    carbs: 60,
    protein: 5,
    fat: 15,
    fiber: 2,
    sugar: 30,
    sodium: 50,
  },
  {
    name: "Semiya Payasam",
    category: "Desserts",
    servingSize: "100 g",
    calories: 150,
    carbs: 24,
    protein: 4,
    fat: 5,
    fiber: 1,
    sugar: 16,
    sodium: 50,
  },
  {
    name: "Ada Pradhaman",
    category: "Desserts",
    servingSize: "100 g",
    calories: 180,
    carbs: 30,
    protein: 3,
    fat: 6,
    fiber: 1,
    sugar: 22,
    sodium: 45,
  },

  // =========================
  // SOUTH INDIAN BEVERAGES
  // =========================

  {
    name: "Ragi Malt",
    category: "Beverages",
    servingSize: "250 ml",
    calories: 130,
    carbs: 24,
    protein: 4,
    fat: 2,
    fiber: 2,
    sugar: 8,
    sodium: 70,
  },
  {
    name: "Badam Milk",
    category: "Beverages",
    servingSize: "250 ml",
    calories: 180,
    carbs: 22,
    protein: 6,
    fat: 8,
    fiber: 2,
    sugar: 18,
    sodium: 80,
  },
  {
    name: "Rose Milk",
    category: "Beverages",
    servingSize: "250 ml",
    calories: 170,
    carbs: 28,
    protein: 5,
    fat: 5,
    fiber: 0,
    sugar: 25,
    sodium: 70,
  },
  {
    name: "Aam Panna",
    category: "Beverages",
    servingSize: "250 ml",
    calories: 80,
    carbs: 20,
    protein: 0,
    fat: 0,
    fiber: 1,
    sugar: 18,
    sodium: 150,
  },
  {
    name: "Jaljeera",
    category: "Beverages",
    servingSize: "250 ml",
    calories: 35,
    carbs: 8,
    protein: 1,
    fat: 0,
    fiber: 1,
    sugar: 4,
    sodium: 300,
  },
// ==========================================
// ADDITIONAL SOUTH INDIAN FOODS - BATCH 2
// ==========================================

{
  name: "Karam Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 210,
  carbs: 32,
  protein: 5,
  fat: 7,
  fiber: 2
},

{
  name: "Neer Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 160,
  carbs: 30,
  protein: 3,
  fat: 3,
  fiber: 1
},

{
  name: "Mangalore Buns",
  category: "South Indian",
  servingSize: "100 g",
  calories: 280,
  carbs: 45,
  protein: 5,
  fat: 9,
  fiber: 2
},

{
  name: "Maddur Vada",
  category: "South Indian",
  servingSize: "100 g",
  calories: 290,
  carbs: 35,
  protein: 6,
  fat: 14,
  fiber: 3
},

{
  name: "Ragi Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 29,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Jowar Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 31,
  protein: 5,
  fat: 3,
  fiber: 3
},

{
  name: "Bajra Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 31,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Foxtail Millet Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Little Millet Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 178,
  carbs: 31,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Kodo Millet Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 176,
  carbs: 30,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Barnyard Millet Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 29,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Ragi Idli",
  category: "South Indian",
  servingSize: "100 g",
  calories: 150,
  carbs: 28,
  protein: 5,
  fat: 2,
  fiber: 3
},

{
  name: "Oats Idli",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 6,
  fat: 3,
  fiber: 3
},

{
  name: "Rava Idli",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 29,
  protein: 5,
  fat: 4,
  fiber: 2
},

{
  name: "Kanchipuram Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 220,
  carbs: 34,
  protein: 6,
  fat: 7,
  fiber: 2
},

{
  name: "Pesarattu Upma",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 30,
  protein: 8,
  fat: 5,
  fiber: 4
},

{
  name: "Green Gram Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 25,
  protein: 9,
  fat: 4,
  fiber: 4
},

{
  name: "Moong Dal Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 24,
  protein: 9,
  fat: 4,
  fiber: 4
},

{
  name: "Adai",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 28,
  protein: 9,
  fat: 5,
  fiber: 5
},

{
  name: "Vegetable Adai",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 26,
  protein: 8,
  fat: 5,
  fiber: 5
},

{
  name: "Keerai Adai",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 24,
  protein: 8,
  fat: 4,
  fiber: 5
},

{
  name: "Kuzhi Paniyaram",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 29,
  protein: 5,
  fat: 6,
  fiber: 2
},

{
  name: "Vegetable Paniyaram",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 27,
  protein: 5,
  fat: 5,
  fiber: 3
},

{
  name: "Ragi Upma",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Vegetable Rava Upma",
  category: "South Indian",
  servingSize: "100 g",
  calories: 150,
  carbs: 25,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Tomato Upma",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Lemon Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Coconut Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 195,
  carbs: 29,
  protein: 3,
  fat: 8,
  fiber: 2
},

{
  name: "Mango Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 31,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Curd Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 135,
  carbs: 22,
  protein: 4,
  fat: 3,
  fiber: 1
},

{
  name: "Mango Curd Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 4,
  fat: 3,
  fiber: 2
},

{
  name: "Pepper Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Curry Leaf Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 30,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Sesame Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 200,
  carbs: 29,
  protein: 5,
  fat: 8,
  fiber: 3
},

{
  name: "Kothamalli Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Beetroot Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 29,
  protein: 3,
  fat: 4,
  fiber: 3
},

{
  name: "Carrot Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 29,
  protein: 3,
  fat: 4,
  fiber: 3
},

{
  name: "Capsicum Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 29,
  protein: 3,
  fat: 4,
  fiber: 2
},

{
  name: "Vegetable Bath",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 29,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Bisi Bele Bath",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 25,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Pulusu Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 150,
  carbs: 27,
  protein: 3,
  fat: 3,
  fiber: 2
},

{
  name: "Gongura Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 29,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Gongura Pachadi Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 29,
  protein: 4,
  fat: 6,
  fiber: 3
},

{
  name: "Ulavacharu Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 28,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Kandi Podi Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 28,
  protein: 6,
  fat: 7,
  fiber: 3
},

{
  name: "Nuvvula Podi Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 205,
  carbs: 28,
  protein: 6,
  fat: 9,
  fiber: 4
},

{
  name: "Idli Upma",
  category: "South Indian",
  servingSize: "100 g",
  calories: 160,
  carbs: 26,
  protein: 5,
  fat: 4,
  fiber: 2
},

{
  name: "Bread Upma",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 29,
  protein: 6,
  fat: 6,
  fiber: 2
},

{
  name: "Aval Upma",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 28,
  protein: 4,
  fat: 3,
  fiber: 2
},

{
  name: "Vegetable Aval Upma",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 4,
  fat: 3,
  fiber: 3
},

{
  name: "Pesarattu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 25,
  protein: 9,
  fat: 3,
  fiber: 4
},

{
  name: "Onion Pesarattu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 26,
  protein: 8,
  fat: 4,
  fiber: 4
},

{
  name: "Ginger Pesarattu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 25,
  protein: 9,
  fat: 3,
  fiber: 4
},

{
  name: "Rava Pesarattu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 29,
  protein: 7,
  fat: 4,
  fiber: 3
},

{
  name: "Masala Pesarattu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 28,
  protein: 8,
  fat: 6,
  fiber: 4
},

{
  name: "Kobbari Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 230,
  carbs: 12,
  protein: 4,
  fat: 19,
  fiber: 5
},

{
  name: "Tomato Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 95,
  carbs: 12,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Gongura Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 125,
  carbs: 10,
  protein: 3,
  fat: 8,
  fiber: 4
},

{
  name: "Dosakaya Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 90,
  carbs: 10,
  protein: 2,
  fat: 5,
  fiber: 2
},

{
  name: "Beerakaya Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 85,
  carbs: 11,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Vankaya Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 110,
  carbs: 12,
  protein: 2,
  fat: 6,
  fiber: 4
},

{
  name: "Dondakaya Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 100,
  carbs: 12,
  protein: 2,
  fat: 5,
  fiber: 3
},

{
  name: "Dosakaya Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 125,
  carbs: 18,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Mukkala Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 90,
  carbs: 14,
  protein: 2,
  fat: 3,
  fiber: 3
},

{
  name: "Gutti Vankaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 145,
  carbs: 12,
  protein: 3,
  fat: 9,
  fiber: 5
},

{
  name: "Dosakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 85,
  carbs: 10,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Sorakaya Dal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 120,
  carbs: 17,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Palak Dal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 125,
  carbs: 16,
  protein: 7,
  fat: 4,
  fiber: 4
},

{
  name: "Mango Dal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 130,
  carbs: 18,
  protein: 6,
  fat: 4,
  fiber: 4
},

{
  name: "Gongura Dal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 125,
  carbs: 17,
  protein: 7,
  fat: 3,
  fiber: 4
},

{
  name: "Mamidikaya Pulihora",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 31,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Nimmakaya Pulihora",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Daddojanam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 135,
  carbs: 22,
  protein: 4,
  fat: 3,
  fiber: 1
},

{
  name: "Kobbari Annam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 195,
  carbs: 29,
  protein: 3,
  fat: 8,
  fiber: 2
},

{
  name: "Chintapandu Pulihora",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 31,
  protein: 3,
  fat: 5,
  fiber: 2
},
// ==========================================
// ADDITIONAL SOUTH INDIAN FOODS - BATCH 3
// ==========================================

{
  name: "Andhra Chicken Biryani",
  category: "South Indian",
  servingSize: "100 g",
  calories: 210,
  carbs: 24,
  protein: 12,
  fat: 8,
  fiber: 2
},

{
  name: "Andhra Mutton Biryani",
  category: "South Indian",
  servingSize: "100 g",
  calories: 245,
  carbs: 23,
  protein: 13,
  fat: 12,
  fiber: 2
},

{
  name: "Ulavacharu Biryani",
  category: "South Indian",
  servingSize: "100 g",
  calories: 205,
  carbs: 30,
  protein: 6,
  fat: 7,
  fiber: 3
},

{
  name: "Gongura Biryani",
  category: "South Indian",
  servingSize: "100 g",
  calories: 195,
  carbs: 29,
  protein: 5,
  fat: 7,
  fiber: 3
},

{
  name: "Vegetable Biryani South Indian",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 28,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Hyderabadi Vegetable Biryani",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 29,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Hyderabadi Chicken Biryani",
  category: "South Indian",
  servingSize: "100 g",
  calories: 215,
  carbs: 24,
  protein: 12,
  fat: 9,
  fiber: 2
},

{
  name: "Hyderabadi Mutton Biryani",
  category: "South Indian",
  servingSize: "100 g",
  calories: 250,
  carbs: 23,
  protein: 13,
  fat: 13,
  fiber: 2
},

{
  name: "Chicken Pulao",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 23,
  protein: 11,
  fat: 7,
  fiber: 1
},

{
  name: "Mutton Pulao",
  category: "South Indian",
  servingSize: "100 g",
  calories: 220,
  carbs: 22,
  protein: 12,
  fat: 10,
  fiber: 1
},

{
  name: "Vegetable Pulao",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 27,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Coconut Milk Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 28,
  protein: 3,
  fat: 8,
  fiber: 2
},

{
  name: "Karnataka Lemon Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Karnataka Tomato Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 29,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Karnataka Coconut Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 195,
  carbs: 29,
  protein: 3,
  fat: 8,
  fiber: 2
},

{
  name: "Tamil Style Tomato Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 29,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Tamil Style Coconut Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 195,
  carbs: 29,
  protein: 3,
  fat: 8,
  fiber: 2
},

{
  name: "Kalkandu Pongal",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 31,
  protein: 4,
  fat: 6,
  fiber: 1
},

{
  name: "Ven Pongal",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 25,
  protein: 5,
  fat: 5,
  fiber: 2
},

{
  name: "Millet Pongal",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Ragi Pongal",
  category: "South Indian",
  servingSize: "100 g",
  calories: 150,
  carbs: 23,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Quinoa Pongal",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 21,
  protein: 6,
  fat: 4,
  fiber: 3
},

{
  name: "Aval Pongal",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 26,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Thinai Pongal",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 25,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Kambu Pongal",
  category: "Millets",
  servingSize: "100 g",
  calories: 155,
  carbs: 25,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Kuthiraivali Pongal",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Samai Pongal",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Paniyaram Kuzhambu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 125,
  carbs: 18,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Kara Kuzhambu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 105,
  carbs: 12,
  protein: 3,
  fat: 5,
  fiber: 3
},

{
  name: "Vatha Kuzhambu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 110,
  carbs: 14,
  protein: 2,
  fat: 5,
  fiber: 3
},

{
  name: "Mor Kuzhambu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 95,
  carbs: 8,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Poondu Kuzhambu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 115,
  carbs: 12,
  protein: 3,
  fat: 6,
  fiber: 3
},

{
  name: "Ennai Kathirikai Kuzhambu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 155,
  carbs: 13,
  protein: 3,
  fat: 10,
  fiber: 5
},

{
  name: "Pumpkin Sambar",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 15,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Drumstick Sambar",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 110,
  carbs: 16,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Brinjal Sambar",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 108,
  carbs: 15,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Onion Sambar",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 15,
  protein: 5,
  fat: 3,
  fiber: 3
},

{
  name: "Radish Sambar",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 100,
  carbs: 14,
  protein: 5,
  fat: 3,
  fiber: 3
},

{
  name: "Carrot Sambar",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 15,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Keerai Sambar",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 14,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Arachuvitta Sambar",
  category: "South Indian",
  servingSize: "100 g",
  calories: 110,
  carbs: 15,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Tiffin Sambar",
  category: "South Indian",
  servingSize: "100 g",
  calories: 105,
  carbs: 15,
  protein: 5,
  fat: 3,
  fiber: 3
},

{
  name: "Rasam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 45,
  carbs: 7,
  protein: 2,
  fat: 1,
  fiber: 1
},

{
  name: "Pepper Rasam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 40,
  carbs: 6,
  protein: 2,
  fat: 1,
  fiber: 1
},

{
  name: "Tomato Rasam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 42,
  carbs: 7,
  protein: 2,
  fat: 1,
  fiber: 1
},

{
  name: "Garlic Rasam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 48,
  carbs: 7,
  protein: 2,
  fat: 2,
  fiber: 1
},

{
  name: "Mysore Rasam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 55,
  carbs: 8,
  protein: 2,
  fat: 2,
  fiber: 1
},

{
  name: "Lemon Rasam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 40,
  carbs: 6,
  protein: 2,
  fat: 1,
  fiber: 1
},

{
  name: "Pineapple Rasam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 55,
  carbs: 10,
  protein: 1,
  fat: 1,
  fiber: 1
},

{
  name: "Mysore Bonda Curry",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 20,
  protein: 4,
  fat: 8,
  fiber: 2
},

{
  name: "Vegetable Kurma",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 135,
  carbs: 13,
  protein: 4,
  fat: 8,
  fiber: 4
},

{
  name: "South Indian Vegetable Kurma",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 140,
  carbs: 14,
  protein: 4,
  fat: 8,
  fiber: 4
},

{
  name: "Avarekalu Kurma",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 145,
  carbs: 17,
  protein: 7,
  fat: 6,
  fiber: 5
},

{
  name: "Avarekalu Usal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 135,
  carbs: 18,
  protein: 8,
  fat: 4,
  fiber: 5
},

{
  name: "Chana Usal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 145,
  carbs: 22,
  protein: 8,
  fat: 3,
  fiber: 6
},

{
  name: "Green Peas Usal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 125,
  carbs: 18,
  protein: 7,
  fat: 3,
  fiber: 5
},

{
  name: "Sprouted Moong Usal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 115,
  carbs: 17,
  protein: 8,
  fat: 2,
  fiber: 4
},

{
  name: "Kollu Sundal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 145,
  carbs: 21,
  protein: 9,
  fat: 3,
  fiber: 7
},

{
  name: "Peanut Sundal",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 285,
  carbs: 18,
  protein: 13,
  fat: 20,
  fiber: 5
},

{
  name: "Chickpea Sundal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 150,
  carbs: 23,
  protein: 8,
  fat: 3,
  fiber: 7
},

{
  name: "Green Gram Sundal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 140,
  carbs: 21,
  protein: 9,
  fat: 3,
  fiber: 6
},

{
  name: "Black Chickpea Sundal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 155,
  carbs: 23,
  protein: 8,
  fat: 3,
  fiber: 7
},

{
  name: "Corn Sundal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 135,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "White Peas Sundal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 145,
  carbs: 23,
  protein: 8,
  fat: 3,
  fiber: 6
},

{
  name: "Karamani Sundal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 145,
  carbs: 22,
  protein: 8,
  fat: 3,
  fiber: 6
},

{
  name: "Thattai",
  category: "South Indian",
  servingSize: "100 g",
  calories: 430,
  carbs: 55,
  protein: 8,
  fat: 20,
  fiber: 4
},

{
  name: "Murukku",
  category: "South Indian",
  servingSize: "100 g",
  calories: 480,
  carbs: 58,
  protein: 7,
  fat: 24,
  fiber: 3
},

{
  name: "Then Murukku",
  category: "South Indian",
  servingSize: "100 g",
  calories: 470,
  carbs: 60,
  protein: 6,
  fat: 22,
  fiber: 3
},

{
  name: "Ribbon Pakoda",
  category: "South Indian",
  servingSize: "100 g",
  calories: 510,
  carbs: 55,
  protein: 8,
  fat: 28,
  fiber: 4
},

{
  name: "Omapodi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 500,
  carbs: 54,
  protein: 8,
  fat: 28,
  fiber: 3
},

{
  name: "Nippattu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 465,
  carbs: 53,
  protein: 8,
  fat: 24,
  fiber: 4
},

{
  name: "Kodubale",
  category: "South Indian",
  servingSize: "100 g",
  calories: 475,
  carbs: 55,
  protein: 7,
  fat: 25,
  fiber: 4
},

{
  name: "Mysore Pak",
  category: "Desserts",
  servingSize: "100 g",
  calories: 470,
  carbs: 52,
  protein: 7,
  fat: 27,
  fiber: 2
},

{
  name: "Dharwad Peda",
  category: "Desserts",
  servingSize: "100 g",
  calories: 390,
  carbs: 48,
  protein: 10,
  fat: 17,
  fiber: 1
},

{
  name: "Kova Peda",
  category: "Desserts",
  servingSize: "100 g",
  calories: 380,
  carbs: 45,
  protein: 11,
  fat: 17,
  fiber: 0
},

{
  name: "Mysore Pak Coconut",
  category: "Desserts",
  servingSize: "100 g",
  calories: 450,
  carbs: 50,
  protein: 6,
  fat: 26,
  fiber: 2
},

{
  name: "Chandrakala",
  category: "Desserts",
  servingSize: "100 g",
  calories: 350,
  carbs: 48,
  protein: 6,
  fat: 15,
  fiber: 2
},

{
  name: "Suryakala",
  category: "Desserts",
  servingSize: "100 g",
  calories: 350,
  carbs: 48,
  protein: 6,
  fat: 15,
  fiber: 2
},

{
  name: "Paal Kozhukattai",
  category: "Desserts",
  servingSize: "100 g",
  calories: 180,
  carbs: 28,
  protein: 4,
  fat: 6,
  fiber: 1
},

{
  name: "Kozhukattai",
  category: "Desserts",
  servingSize: "100 g",
  calories: 175,
  carbs: 31,
  protein: 3,
  fat: 4,
  fiber: 2
},

{
  name: "Ellu Kozhukattai",
  category: "Desserts",
  servingSize: "100 g",
  calories: 210,
  carbs: 30,
  protein: 5,
  fat: 8,
  fiber: 3
},

{
  name: "Ammini Kozhukattai",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 29,
  protein: 3,
  fat: 4,
  fiber: 2
},

{
  name: "Modak",
  category: "Desserts",
  servingSize: "100 g",
  calories: 225,
  carbs: 37,
  protein: 4,
  fat: 7,
  fiber: 2
},

{
  name: "Kadalai Paruppu Payasam",
  category: "Desserts",
  servingSize: "100 g",
  calories: 175,
  carbs: 27,
  protein: 5,
  fat: 5,
  fiber: 3
},

{
  name: "Moong Dal Payasam",
  category: "Desserts",
  servingSize: "100 g",
  calories: 165,
  carbs: 26,
  protein: 5,
  fat: 5,
  fiber: 2
},

{
  name: "Pasi Paruppu Payasam",
  category: "Desserts",
  servingSize: "100 g",
  calories: 165,
  carbs: 26,
  protein: 5,
  fat: 5,
  fiber: 2
},

{
  name: "Aval Payasam",
  category: "Desserts",
  servingSize: "100 g",
  calories: 175,
  carbs: 29,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Carrot Payasam",
  category: "Desserts",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 3,
  fat: 4,
  fiber: 2
},

{
  name: "Beetroot Payasam",
  category: "Desserts",
  servingSize: "100 g",
  calories: 150,
  carbs: 25,
  protein: 3,
  fat: 4,
  fiber: 2
},

{
  name: "Pineapple Kesari",
  category: "Desserts",
  servingSize: "100 g",
  calories: 260,
  carbs: 42,
  protein: 3,
  fat: 9,
  fiber: 2
},

{
  name: "Banana Kesari",
  category: "Desserts",
  servingSize: "100 g",
  calories: 265,
  carbs: 43,
  protein: 3,
  fat: 9,
  fiber: 2
},

{
  name: "Rava Kesari",
  category: "Desserts",
  servingSize: "100 g",
  calories: 270,
  carbs: 43,
  protein: 4,
  fat: 9,
  fiber: 2
},

{
  name: "Kesari Bath",
  category: "Desserts",
  servingSize: "100 g",
  calories: 265,
  carbs: 42,
  protein: 4,
  fat: 9,
  fiber: 2
},
// ==========================================
// ADDITIONAL SOUTH INDIAN FOODS - BATCH 4
// ==========================================

{
  name: "Andhra Pulihora",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 31,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Andhra Tomato Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 125,
  carbs: 17,
  protein: 7,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Gongura Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 125,
  carbs: 17,
  protein: 7,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Dosakaya Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 120,
  carbs: 17,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Beerakaya Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 120,
  carbs: 17,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Mamidikaya Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 130,
  carbs: 18,
  protein: 6,
  fat: 4,
  fiber: 4
},

{
  name: "Andhra Palakura Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 125,
  carbs: 16,
  protein: 7,
  fat: 4,
  fiber: 4
},

{
  name: "Andhra Munagaku Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 125,
  carbs: 17,
  protein: 7,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Sorakaya Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 120,
  carbs: 17,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Cabbage Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 120,
  carbs: 17,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Dosakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 90,
  carbs: 11,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Andhra Sorakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 85,
  carbs: 11,
  protein: 2,
  fat: 3,
  fiber: 3
},

{
  name: "Andhra Beerakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 90,
  carbs: 11,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Andhra Bendakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 125,
  carbs: 12,
  protein: 3,
  fat: 7,
  fiber: 4
},

{
  name: "Andhra Dondakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 115,
  carbs: 12,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Andhra Cabbage Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 100,
  carbs: 12,
  protein: 3,
  fat: 5,
  fiber: 4
},

{
  name: "Andhra Carrot Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 14,
  protein: 2,
  fat: 4,
  fiber: 4
},

{
  name: "Andhra Beetroot Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 15,
  protein: 2,
  fat: 4,
  fiber: 4
},

{
  name: "Andhra Cauliflower Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 115,
  carbs: 12,
  protein: 4,
  fat: 6,
  fiber: 4
},

{
  name: "Andhra Potato Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 135,
  carbs: 20,
  protein: 3,
  fat: 5,
  fiber: 3
},

{
  name: "Andhra Tomato Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 85,
  carbs: 10,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Andhra Green Beans Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 100,
  carbs: 12,
  protein: 4,
  fat: 4,
  fiber: 4
},

{
  name: "Andhra Chikkudukaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 110,
  carbs: 13,
  protein: 4,
  fat: 5,
  fiber: 5
},

{
  name: "Andhra Vankaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 150,
  carbs: 13,
  protein: 3,
  fat: 10,
  fiber: 5
},

{
  name: "Andhra Bendakaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 145,
  carbs: 12,
  protein: 3,
  fat: 9,
  fiber: 4
},

{
  name: "Andhra Dondakaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 140,
  carbs: 13,
  protein: 3,
  fat: 9,
  fiber: 4
},

{
  name: "Andhra Aloo Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 175,
  carbs: 23,
  protein: 3,
  fat: 8,
  fiber: 3
},

{
  name: "Andhra Aratikaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 165,
  carbs: 25,
  protein: 2,
  fat: 7,
  fiber: 3
},

{
  name: "Andhra Kakarakaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 125,
  carbs: 12,
  protein: 3,
  fat: 7,
  fiber: 5
},

{
  name: "Andhra Dosakaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 110,
  carbs: 12,
  protein: 2,
  fat: 6,
  fiber: 3
},

{
  name: "Andhra Sorakaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 11,
  protein: 2,
  fat: 6,
  fiber: 3
},

{
  name: "Andhra Cabbage Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 110,
  carbs: 12,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Andhra Beans Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 115,
  carbs: 13,
  protein: 4,
  fat: 5,
  fiber: 4
},

{
  name: "Andhra Carrot Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 120,
  carbs: 15,
  protein: 2,
  fat: 6,
  fiber: 4
},

{
  name: "Andhra Beetroot Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 120,
  carbs: 16,
  protein: 2,
  fat: 6,
  fiber: 4
},

{
  name: "Andhra Mushroom Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 115,
  carbs: 8,
  protein: 5,
  fat: 7,
  fiber: 2
},

{
  name: "Andhra Mushroom Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 130,
  carbs: 8,
  protein: 5,
  fat: 9,
  fiber: 2
},

{
  name: "Andhra Paneer Curry",
  category: "Dairy",
  servingSize: "100 g",
  calories: 230,
  carbs: 8,
  protein: 12,
  fat: 17,
  fiber: 2
},

{
  name: "Andhra Paneer Fry",
  category: "Dairy",
  servingSize: "100 g",
  calories: 250,
  carbs: 7,
  protein: 13,
  fat: 20,
  fiber: 1
},

{
  name: "Andhra Egg Curry",
  category: "Eggs",
  servingSize: "100 g",
  calories: 165,
  carbs: 5,
  protein: 10,
  fat: 12,
  fiber: 1
},

{
  name: "Andhra Egg Fry",
  category: "Eggs",
  servingSize: "100 g",
  calories: 175,
  carbs: 3,
  protein: 11,
  fat: 13,
  fiber: 1
},

{
  name: "Andhra Egg Roast",
  category: "Eggs",
  servingSize: "100 g",
  calories: 180,
  carbs: 5,
  protein: 11,
  fat: 13,
  fiber: 1
},

{
  name: "Andhra Kodi Vepudu",
  category: "Meat",
  servingSize: "100 g",
  calories: 220,
  carbs: 5,
  protein: 24,
  fat: 12,
  fiber: 1
},

{
  name: "Andhra Chicken Curry",
  category: "Meat",
  servingSize: "100 g",
  calories: 205,
  carbs: 6,
  protein: 22,
  fat: 11,
  fiber: 2
},

{
  name: "Andhra Chicken Roast",
  category: "Meat",
  servingSize: "100 g",
  calories: 225,
  carbs: 5,
  protein: 24,
  fat: 13,
  fiber: 1
},

{
  name: "Andhra Chicken Pulusu",
  category: "Meat",
  servingSize: "100 g",
  calories: 185,
  carbs: 7,
  protein: 21,
  fat: 9,
  fiber: 2
},

{
  name: "Andhra Mutton Pulusu",
  category: "Meat",
  servingSize: "100 g",
  calories: 230,
  carbs: 6,
  protein: 19,
  fat: 15,
  fiber: 2
},

{
  name: "Andhra Mutton Roast",
  category: "Meat",
  servingSize: "100 g",
  calories: 250,
  carbs: 4,
  protein: 21,
  fat: 17,
  fiber: 1
},

{
  name: "Andhra Mutton Fry",
  category: "Meat",
  servingSize: "100 g",
  calories: 255,
  carbs: 5,
  protein: 21,
  fat: 18,
  fiber: 1
},

{
  name: "Andhra Fish Curry",
  category: "Seafood",
  servingSize: "100 g",
  calories: 155,
  carbs: 5,
  protein: 20,
  fat: 6,
  fiber: 1
},

{
  name: "Andhra Fish Pulusu",
  category: "Seafood",
  servingSize: "100 g",
  calories: 145,
  carbs: 6,
  protein: 19,
  fat: 5,
  fiber: 1
},

{
  name: "Andhra Fish Fry",
  category: "Seafood",
  servingSize: "100 g",
  calories: 210,
  carbs: 8,
  protein: 21,
  fat: 11,
  fiber: 1
},

{
  name: "Andhra Prawn Curry",
  category: "Seafood",
  servingSize: "100 g",
  calories: 165,
  carbs: 6,
  protein: 20,
  fat: 7,
  fiber: 1
},

{
  name: "Andhra Prawn Masala",
  category: "Seafood",
  servingSize: "100 g",
  calories: 175,
  carbs: 7,
  protein: 20,
  fat: 8,
  fiber: 2
},

{
  name: "Andhra Crab Curry",
  category: "Seafood",
  servingSize: "100 g",
  calories: 145,
  carbs: 5,
  protein: 18,
  fat: 6,
  fiber: 1
},

{
  name: "Andhra Crab Fry",
  category: "Seafood",
  servingSize: "100 g",
  calories: 180,
  carbs: 6,
  protein: 19,
  fat: 9,
  fiber: 1
},

{
  name: "Gongura Chicken",
  category: "Meat",
  servingSize: "100 g",
  calories: 210,
  carbs: 5,
  protein: 23,
  fat: 11,
  fiber: 2
},

{
  name: "Gongura Mutton",
  category: "Meat",
  servingSize: "100 g",
  calories: 235,
  carbs: 5,
  protein: 19,
  fat: 15,
  fiber: 2
},

{
  name: "Gongura Fish",
  category: "Seafood",
  servingSize: "100 g",
  calories: 155,
  carbs: 5,
  protein: 20,
  fat: 6,
  fiber: 2
},

{
  name: "Gongura Prawns",
  category: "Seafood",
  servingSize: "100 g",
  calories: 170,
  carbs: 5,
  protein: 20,
  fat: 8,
  fiber: 2
},

{
  name: "Royyala Kura",
  category: "Seafood",
  servingSize: "100 g",
  calories: 165,
  carbs: 6,
  protein: 20,
  fat: 7,
  fiber: 1
},

{
  name: "Royyala Pulusu",
  category: "Seafood",
  servingSize: "100 g",
  calories: 150,
  carbs: 6,
  protein: 19,
  fat: 6,
  fiber: 1
},

{
  name: "Nellore Chepala Pulusu",
  category: "Seafood",
  servingSize: "100 g",
  calories: 150,
  carbs: 6,
  protein: 20,
  fat: 5,
  fiber: 1
},

{
  name: "Ulavacharu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 75,
  carbs: 11,
  protein: 4,
  fat: 2,
  fiber: 3
},

{
  name: "Pappucharu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 85,
  carbs: 12,
  protein: 4,
  fat: 2,
  fiber: 3
},

{
  name: "Majjiga Pulusu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 80,
  carbs: 6,
  protein: 3,
  fat: 5,
  fiber: 1
},

{
  name: "Perugu Pachadi",
  category: "Dairy",
  servingSize: "100 g",
  calories: 85,
  carbs: 6,
  protein: 4,
  fat: 5,
  fiber: 1
},

{
  name: "Dosakaya Perugu Pachadi",
  category: "Dairy",
  servingSize: "100 g",
  calories: 75,
  carbs: 6,
  protein: 4,
  fat: 4,
  fiber: 1
},

{
  name: "Beetroot Perugu Pachadi",
  category: "Dairy",
  servingSize: "100 g",
  calories: 80,
  carbs: 8,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Carrot Perugu Pachadi",
  category: "Dairy",
  servingSize: "100 g",
  calories: 80,
  carbs: 8,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Sorakaya Perugu Pachadi",
  category: "Dairy",
  servingSize: "100 g",
  calories: 75,
  carbs: 6,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Vankaya Perugu Pachadi",
  category: "Dairy",
  servingSize: "100 g",
  calories: 90,
  carbs: 7,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Pachimirapakaya Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 110,
  carbs: 8,
  protein: 2,
  fat: 8,
  fiber: 3
},

{
  name: "Gongura Chutney",
  category: "South Indian",
  servingSize: "100 g",
  calories: 130,
  carbs: 9,
  protein: 3,
  fat: 9,
  fiber: 4
},

{
  name: "Coconut Chutney",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 8,
  protein: 3,
  fat: 16,
  fiber: 4
},

{
  name: "Peanut Chutney",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 300,
  carbs: 12,
  protein: 12,
  fat: 24,
  fiber: 5
},

{
  name: "Palli Chutney",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 300,
  carbs: 12,
  protein: 12,
  fat: 24,
  fiber: 5
},

{
  name: "Sesame Chutney",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 310,
  carbs: 11,
  protein: 10,
  fat: 27,
  fiber: 6
},

{
  name: "Flaxseed Chutney",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 350,
  carbs: 12,
  protein: 14,
  fat: 29,
  fiber: 10
},

{
  name: "Curry Leaf Chutney",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 10,
  protein: 4,
  fat: 10,
  fiber: 5
},

{
  name: "Mint Chutney South Indian",
  category: "South Indian",
  servingSize: "100 g",
  calories: 75,
  carbs: 9,
  protein: 2,
  fat: 3,
  fiber: 3
},

{
  name: "Coriander Chutney South Indian",
  category: "South Indian",
  servingSize: "100 g",
  calories: 70,
  carbs: 8,
  protein: 2,
  fat: 3,
  fiber: 3
},

{
  name: "Allam Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 24,
  protein: 2,
  fat: 6,
  fiber: 3
},

{
  name: "Dosakaya Pickle",
  category: "South Indian",
  servingSize: "100 g",
  calories: 135,
  carbs: 10,
  protein: 2,
  fat: 10,
  fiber: 2
},

{
  name: "Mango Avakaya",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 13,
  protein: 3,
  fat: 13,
  fiber: 3
},

{
  name: "Gongura Pickle",
  category: "South Indian",
  servingSize: "100 g",
  calories: 160,
  carbs: 9,
  protein: 3,
  fat: 13,
  fiber: 4
},

{
  name: "Tomato Pickle",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 12,
  protein: 2,
  fat: 10,
  fiber: 3
},

{
  name: "Lemon Pickle South Indian",
  category: "South Indian",
  servingSize: "100 g",
  calories: 140,
  carbs: 10,
  protein: 2,
  fat: 10,
  fiber: 3
},

{
  name: "Ginger Pickle",
  category: "South Indian",
  servingSize: "100 g",
  calories: 150,
  carbs: 18,
  protein: 2,
  fat: 8,
  fiber: 3
},

{
  name: "Chintakaya Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 14,
  protein: 2,
  fat: 9,
  fiber: 3
},
// ==========================================
// ADDITIONAL SOUTH INDIAN FOODS - BATCH 5
// ==========================================

{
  name: "Appam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 160,
  carbs: 31,
  protein: 3,
  fat: 2,
  fiber: 1
},

{
  name: "Palappam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 32,
  protein: 3,
  fat: 2,
  fiber: 1
},

{
  name: "Egg Appam",
  category: "Eggs",
  servingSize: "100 g",
  calories: 185,
  carbs: 25,
  protein: 7,
  fat: 6,
  fiber: 1
},

{
  name: "Vellayappam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 30,
  protein: 3,
  fat: 2,
  fiber: 1
},

{
  name: "Kallappam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 31,
  protein: 3,
  fat: 3,
  fiber: 1
},

{
  name: "Idiyappam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 38,
  protein: 2,
  fat: 1,
  fiber: 1
},

{
  name: "Ragi Idiyappam",
  category: "Millets",
  servingSize: "100 g",
  calories: 165,
  carbs: 34,
  protein: 4,
  fat: 2,
  fiber: 3
},

{
  name: "String Hopper",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 38,
  protein: 2,
  fat: 1,
  fiber: 1
},

{
  name: "Kerala Puttu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 34,
  protein: 3,
  fat: 2,
  fiber: 2
},

{
  name: "Ragi Puttu",
  category: "Millets",
  servingSize: "100 g",
  calories: 165,
  carbs: 31,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Chiratta Puttu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 34,
  protein: 3,
  fat: 3,
  fiber: 2
},

{
  name: "Wheat Puttu",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 165,
  carbs: 31,
  protein: 6,
  fat: 2,
  fiber: 4
},

{
  name: "Puttu Kadala Curry",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 25,
  protein: 6,
  fat: 4,
  fiber: 5
},

{
  name: "Kadala Curry",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 145,
  carbs: 20,
  protein: 7,
  fat: 4,
  fiber: 6
},

{
  name: "Kerala Vegetable Stew",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 125,
  carbs: 10,
  protein: 3,
  fat: 8,
  fiber: 3
},

{
  name: "Kerala Chicken Stew",
  category: "Meat",
  servingSize: "100 g",
  calories: 175,
  carbs: 7,
  protein: 18,
  fat: 9,
  fiber: 2
},

{
  name: "Kerala Mutton Stew",
  category: "Meat",
  servingSize: "100 g",
  calories: 215,
  carbs: 7,
  protein: 17,
  fat: 14,
  fiber: 2
},

{
  name: "Kerala Fish Moilee",
  category: "Seafood",
  servingSize: "100 g",
  calories: 165,
  carbs: 6,
  protein: 19,
  fat: 8,
  fiber: 1
},

{
  name: "Kerala Fish Curry",
  category: "Seafood",
  servingSize: "100 g",
  calories: 155,
  carbs: 5,
  protein: 19,
  fat: 7,
  fiber: 1
},

{
  name: "Kerala Prawn Curry",
  category: "Seafood",
  servingSize: "100 g",
  calories: 165,
  carbs: 6,
  protein: 20,
  fat: 7,
  fiber: 1
},

{
  name: "Kerala Crab Curry",
  category: "Seafood",
  servingSize: "100 g",
  calories: 150,
  carbs: 5,
  protein: 18,
  fat: 7,
  fiber: 1
},

{
  name: "Kerala Beef Curry",
  category: "Meat",
  servingSize: "100 g",
  calories: 220,
  carbs: 6,
  protein: 20,
  fat: 14,
  fiber: 2
},

{
  name: "Kerala Beef Fry",
  category: "Meat",
  servingSize: "100 g",
  calories: 250,
  carbs: 5,
  protein: 21,
  fat: 17,
  fiber: 1
},

{
  name: "Kerala Chicken Roast",
  category: "Meat",
  servingSize: "100 g",
  calories: 215,
  carbs: 5,
  protein: 23,
  fat: 12,
  fiber: 1
},

{
  name: "Kerala Chicken Curry",
  category: "Meat",
  servingSize: "100 g",
  calories: 200,
  carbs: 6,
  protein: 22,
  fat: 10,
  fiber: 2
},

{
  name: "Kerala Mutton Curry",
  category: "Meat",
  servingSize: "100 g",
  calories: 225,
  carbs: 6,
  protein: 19,
  fat: 14,
  fiber: 2
},

{
  name: "Kerala Mutton Roast",
  category: "Meat",
  servingSize: "100 g",
  calories: 245,
  carbs: 5,
  protein: 20,
  fat: 17,
  fiber: 1
},

{
  name: "Kerala Egg Roast",
  category: "Eggs",
  servingSize: "100 g",
  calories: 175,
  carbs: 5,
  protein: 10,
  fat: 13,
  fiber: 1
},

{
  name: "Kerala Egg Curry",
  category: "Eggs",
  servingSize: "100 g",
  calories: 165,
  carbs: 6,
  protein: 10,
  fat: 11,
  fiber: 1
},

{
  name: "Kerala Egg Porotta",
  category: "Eggs",
  servingSize: "100 g",
  calories: 250,
  carbs: 28,
  protein: 8,
  fat: 12,
  fiber: 2
},

{
  name: "Kerala Parotta",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 320,
  carbs: 42,
  protein: 7,
  fat: 14,
  fiber: 3
},

{
  name: "Malabar Parotta",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 320,
  carbs: 42,
  protein: 7,
  fat: 14,
  fiber: 3
},

{
  name: "Wheat Parotta",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 270,
  carbs: 43,
  protein: 9,
  fat: 8,
  fiber: 5
},

{
  name: "Kerala Chapati",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 250,
  carbs: 45,
  protein: 8,
  fat: 4,
  fiber: 6
},

{
  name: "Kerala Kappa Puzhukku",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 150,
  carbs: 34,
  protein: 2,
  fat: 1,
  fiber: 3
},

{
  name: "Kappa Biriyani",
  category: "South Indian",
  servingSize: "100 g",
  calories: 185,
  carbs: 30,
  protein: 5,
  fat: 6,
  fiber: 3
},

{
  name: "Tapioca Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 145,
  carbs: 29,
  protein: 2,
  fat: 3,
  fiber: 3
},

{
  name: "Kerala Avial",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 120,
  carbs: 12,
  protein: 3,
  fat: 7,
  fiber: 4
},

{
  name: "Kerala Thoran",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 110,
  carbs: 10,
  protein: 3,
  fat: 7,
  fiber: 4
},

{
  name: "Beans Thoran",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 11,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Cabbage Thoran",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 100,
  carbs: 10,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Carrot Thoran",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 12,
  protein: 2,
  fat: 6,
  fiber: 4
},

{
  name: "Beetroot Thoran",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 13,
  protein: 2,
  fat: 6,
  fiber: 4
},

{
  name: "Drumstick Leaves Thoran",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 115,
  carbs: 9,
  protein: 5,
  fat: 7,
  fiber: 5
},

{
  name: "Kerala Sambar",
  category: "South Indian",
  servingSize: "100 g",
  calories: 105,
  carbs: 15,
  protein: 5,
  fat: 3,
  fiber: 3
},

{
  name: "Kerala Rasam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 45,
  carbs: 7,
  protein: 2,
  fat: 1,
  fiber: 1
},

{
  name: "Kerala Moru Curry",
  category: "Dairy",
  servingSize: "100 g",
  calories: 75,
  carbs: 6,
  protein: 3,
  fat: 4,
  fiber: 1
},

{
  name: "Kerala Pulissery",
  category: "Dairy",
  servingSize: "100 g",
  calories: 85,
  carbs: 8,
  protein: 3,
  fat: 5,
  fiber: 1
},

{
  name: "Kerala Pachadi",
  category: "Dairy",
  servingSize: "100 g",
  calories: 90,
  carbs: 8,
  protein: 3,
  fat: 6,
  fiber: 2
},

{
  name: "Pineapple Pachadi Kerala",
  category: "Dairy",
  servingSize: "100 g",
  calories: 105,
  carbs: 15,
  protein: 2,
  fat: 4,
  fiber: 2
},

{
  name: "Beetroot Pachadi Kerala",
  category: "Dairy",
  servingSize: "100 g",
  calories: 95,
  carbs: 10,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Mango Pachadi Kerala",
  category: "Dairy",
  servingSize: "100 g",
  calories: 100,
  carbs: 14,
  protein: 2,
  fat: 4,
  fiber: 2
},

{
  name: "Kerala Kadhi",
  category: "Dairy",
  servingSize: "100 g",
  calories: 85,
  carbs: 8,
  protein: 3,
  fat: 5,
  fiber: 1
},

{
  name: "Kerala Kanji",
  category: "Grains & Cereals",
  servingSize: "100 g",
  calories: 70,
  carbs: 14,
  protein: 2,
  fat: 1,
  fiber: 1
},

{
  name: "Rice Kanji",
  category: "Grains & Cereals",
  servingSize: "100 g",
  calories: 65,
  carbs: 14,
  protein: 1,
  fat: 0,
  fiber: 1
},

{
  name: "Ragi Kanji",
  category: "Millets",
  servingSize: "100 g",
  calories: 80,
  carbs: 15,
  protein: 3,
  fat: 1,
  fiber: 2
},

{
  name: "Kambu Koozh",
  category: "Millets",
  servingSize: "100 g",
  calories: 85,
  carbs: 16,
  protein: 3,
  fat: 1,
  fiber: 2
},

{
  name: "Ragi Koozh",
  category: "Millets",
  servingSize: "100 g",
  calories: 80,
  carbs: 15,
  protein: 3,
  fat: 1,
  fiber: 2
},

{
  name: "Neer Mor",
  category: "Dairy",
  servingSize: "100 ml",
  calories: 35,
  carbs: 3,
  protein: 2,
  fat: 1,
  fiber: 0
},

{
  name: "Sambaram",
  category: "Dairy",
  servingSize: "100 ml",
  calories: 35,
  carbs: 3,
  protein: 2,
  fat: 1,
  fiber: 0
},

{
  name: "Spiced Buttermilk South Indian",
  category: "Dairy",
  servingSize: "100 ml",
  calories: 35,
  carbs: 3,
  protein: 2,
  fat: 1,
  fiber: 0
},

{
  name: "Kerala Sulaimani Tea",
  category: "Beverages",
  servingSize: "100 ml",
  calories: 25,
  carbs: 6,
  protein: 0,
  fat: 0,
  fiber: 0
},

{
  name: "Kerala Black Tea",
  category: "Beverages",
  servingSize: "100 ml",
  calories: 20,
  carbs: 4,
  protein: 0,
  fat: 0,
  fiber: 0
},

{
  name: "Kerala Filter Coffee",
  category: "Beverages",
  servingSize: "100 ml",
  calories: 55,
  carbs: 7,
  protein: 2,
  fat: 2,
  fiber: 0
},

{
  name: "South Indian Filter Coffee",
  category: "Beverages",
  servingSize: "100 ml",
  calories: 55,
  carbs: 7,
  protein: 2,
  fat: 2,
  fiber: 0
},

{
  name: "Madras Filter Coffee",
  category: "Beverages",
  servingSize: "100 ml",
  calories: 55,
  carbs: 7,
  protein: 2,
  fat: 2,
  fiber: 0
},

{
  name: "Karnataka Filter Coffee",
  category: "Beverages",
  servingSize: "100 ml",
  calories: 55,
  carbs: 7,
  protein: 2,
  fat: 2,
  fiber: 0
},

{
  name: "Karnataka Ragi Mudde",
  category: "Millets",
  servingSize: "100 g",
  calories: 120,
  carbs: 25,
  protein: 3,
  fat: 1,
  fiber: 3
},

{
  name: "Ragi Mudde",
  category: "Millets",
  servingSize: "100 g",
  calories: 120,
  carbs: 25,
  protein: 3,
  fat: 1,
  fiber: 3
},

{
  name: "Jowar Roti Karnataka",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 230,
  carbs: 43,
  protein: 7,
  fat: 3,
  fiber: 6
},

{
  name: "Ragi Roti Karnataka",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 215,
  carbs: 39,
  protein: 6,
  fat: 4,
  fiber: 5
},

{
  name: "Akki Roti",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 220,
  carbs: 38,
  protein: 4,
  fat: 6,
  fiber: 2
},

{
  name: "Ragi Rotti",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 215,
  carbs: 39,
  protein: 6,
  fat: 4,
  fiber: 5
},

{
  name: "Bajra Roti Karnataka",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 235,
  carbs: 42,
  protein: 7,
  fat: 4,
  fiber: 7
},

{
  name: "Karnataka Bisibele Bath",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 25,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Karnataka Vangi Bath",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 29,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Karnataka Chow Chow Bath",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 27,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Karnataka Rava Bath",
  category: "South Indian",
  servingSize: "100 g",
  calories: 150,
  carbs: 25,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Karnataka Khara Bath",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 25,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Karnataka Kesari Bath",
  category: "Desserts",
  servingSize: "100 g",
  calories: 265,
  carbs: 42,
  protein: 4,
  fat: 9,
  fiber: 2
},

{
  name: "Davanagere Benne Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 235,
  carbs: 32,
  protein: 5,
  fat: 9,
  fiber: 2
},

{
  name: "Mysore Masala Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 220,
  carbs: 31,
  protein: 5,
  fat: 8,
  fiber: 2
},

{
  name: "Mangalore Masala Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 215,
  carbs: 31,
  protein: 5,
  fat: 7,
  fiber: 2
},

{
  name: "Karnataka Set Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 205,
  carbs: 32,
  protein: 5,
  fat: 6,
  fiber: 2
},

{
  name: "Karnataka Rava Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 210,
  carbs: 34,
  protein: 4,
  fat: 7,
  fiber: 1
},

{
  name: "Mangalore Goli Bajje",
  category: "South Indian",
  servingSize: "100 g",
  calories: 280,
  carbs: 35,
  protein: 5,
  fat: 14,
  fiber: 2
},

{
  name: "Mysore Bonda Karnataka",
  category: "South Indian",
  servingSize: "100 g",
  calories: 285,
  carbs: 35,
  protein: 6,
  fat: 14,
  fiber: 2
},

{
  name: "Karnataka Maddur Vada",
  category: "South Indian",
  servingSize: "100 g",
  calories: 290,
  carbs: 35,
  protein: 6,
  fat: 14,
  fiber: 3
},

{
  name: "Karnataka Chitranna",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Karnataka Puliyogare",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 31,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Karnataka Mosaru Anna",
  category: "South Indian",
  servingSize: "100 g",
  calories: 135,
  carbs: 22,
  protein: 4,
  fat: 3,
  fiber: 1
},
// ==========================================
// ADDITIONAL SOUTH INDIAN FOODS - BATCH 6
// ==========================================

{
  name: "Kanchipuram Idli Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 28,
  protein: 5,
  fat: 4,
  fiber: 2
},

{
  name: "Thanjavur Idli",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 27,
  protein: 5,
  fat: 2,
  fiber: 2
},

{
  name: "Coimbatore Idli",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 27,
  protein: 5,
  fat: 2,
  fiber: 2
},

{
  name: "Madurai Kari Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 235,
  carbs: 25,
  protein: 10,
  fat: 11,
  fiber: 2
},

{
  name: "Madurai Egg Parotta",
  category: "Eggs",
  servingSize: "100 g",
  calories: 255,
  carbs: 29,
  protein: 9,
  fat: 12,
  fiber: 2
},

{
  name: "Madurai Bun Parotta",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 310,
  carbs: 43,
  protein: 6,
  fat: 13,
  fiber: 2
},

{
  name: "Madurai Parotta",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 320,
  carbs: 42,
  protein: 7,
  fat: 14,
  fiber: 3
},

{
  name: "Tamil Nadu Kothu Parotta",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 280,
  carbs: 34,
  protein: 8,
  fat: 13,
  fiber: 2
},

{
  name: "Egg Kothu Parotta",
  category: "Eggs",
  servingSize: "100 g",
  calories: 270,
  carbs: 31,
  protein: 10,
  fat: 13,
  fiber: 2
},

{
  name: "Chicken Kothu Parotta",
  category: "Meat",
  servingSize: "100 g",
  calories: 250,
  carbs: 28,
  protein: 13,
  fat: 11,
  fiber: 2
},

{
  name: "Mutton Kothu Parotta",
  category: "Meat",
  servingSize: "100 g",
  calories: 270,
  carbs: 27,
  protein: 13,
  fat: 14,
  fiber: 2
},

{
  name: "Chilli Parotta",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 285,
  carbs: 35,
  protein: 6,
  fat: 14,
  fiber: 2
},

{
  name: "Coin Parotta",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 315,
  carbs: 41,
  protein: 7,
  fat: 14,
  fiber: 2
},

{
  name: "Veechu Parotta",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 315,
  carbs: 41,
  protein: 7,
  fat: 14,
  fiber: 2
},

{
  name: "Bun Parotta",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 310,
  carbs: 43,
  protein: 6,
  fat: 13,
  fiber: 2
},

{
  name: "Wheat Appam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 28,
  protein: 4,
  fat: 2,
  fiber: 3
},

{
  name: "Sweet Appam",
  category: "Desserts",
  servingSize: "100 g",
  calories: 245,
  carbs: 42,
  protein: 3,
  fat: 7,
  fiber: 2
},

{
  name: "Kuzhi Appam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 30,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Kambu Dosa",
  category: "Millets",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Thinai Dosa",
  category: "Millets",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Samai Dosa",
  category: "Millets",
  servingSize: "100 g",
  calories: 170,
  carbs: 29,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Kuthiraivali Dosa",
  category: "Millets",
  servingSize: "100 g",
  calories: 170,
  carbs: 29,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Kodo Millet Dosa Tamil",
  category: "Millets",
  servingSize: "100 g",
  calories: 172,
  carbs: 29,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Millet Idli Tamil",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 5,
  fat: 3,
  fiber: 3
},

{
  name: "Thinai Idli",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 5,
  fat: 3,
  fiber: 3
},

{
  name: "Kambu Idli",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Samai Idli",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 3
},

{
  name: "Kuthiraivali Idli",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 3
},

{
  name: "Millet Upma Tamil",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Thinai Upma",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Kambu Upma",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 25,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Samai Upma",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Kuthiraivali Upma",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Ragi Semiya Upma",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 4,
  fat: 3,
  fiber: 3
},

{
  name: "Semiya Upma Tamil",
  category: "South Indian",
  servingSize: "100 g",
  calories: 150,
  carbs: 26,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Vegetable Semiya Upma",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Lemon Sevai Tamil",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 31,
  protein: 3,
  fat: 4,
  fiber: 2
},

{
  name: "Coconut Sevai Tamil",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 30,
  protein: 3,
  fat: 7,
  fiber: 2
},

{
  name: "Tomato Sevai Tamil",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 29,
  protein: 3,
  fat: 4,
  fiber: 2
},

{
  name: "Curd Sevai",
  category: "Dairy",
  servingSize: "100 g",
  calories: 140,
  carbs: 22,
  protein: 4,
  fat: 3,
  fiber: 1
},

{
  name: "Vegetable Sevai",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 27,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Puli Aval",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 29,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Thayir Aval",
  category: "Dairy",
  servingSize: "100 g",
  calories: 130,
  carbs: 21,
  protein: 4,
  fat: 3,
  fiber: 2
},

{
  name: "Aval Puttu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 32,
  protein: 3,
  fat: 4,
  fiber: 2
},

{
  name: "Sweet Aval",
  category: "Desserts",
  servingSize: "100 g",
  calories: 210,
  carbs: 37,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Aval Nanachathu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 28,
  protein: 4,
  fat: 3,
  fiber: 2
},

{
  name: "Kozhukattai Sweet",
  category: "Desserts",
  servingSize: "100 g",
  calories: 220,
  carbs: 38,
  protein: 4,
  fat: 6,
  fiber: 2
},

{
  name: "Ulundu Kozhukattai",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 27,
  protein: 6,
  fat: 4,
  fiber: 3
},

{
  name: "Ammini Kozhukattai Spicy",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 28,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Pidi Kozhukattai",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 31,
  protein: 3,
  fat: 3,
  fiber: 2
},

{
  name: "Ragi Kozhukattai",
  category: "Millets",
  servingSize: "100 g",
  calories: 165,
  carbs: 29,
  protein: 4,
  fat: 3,
  fiber: 3
},

{
  name: "Kambu Kozhukattai",
  category: "Millets",
  servingSize: "100 g",
  calories: 165,
  carbs: 29,
  protein: 4,
  fat: 3,
  fiber: 4
},

{
  name: "Paniyaram Sweet Tamil",
  category: "Desserts",
  servingSize: "100 g",
  calories: 235,
  carbs: 38,
  protein: 4,
  fat: 7,
  fiber: 2
},

{
  name: "Kara Paniyaram Tamil",
  category: "South Indian",
  servingSize: "100 g",
  calories: 185,
  carbs: 28,
  protein: 5,
  fat: 6,
  fiber: 2
},

{
  name: "Onion Paniyaram Tamil",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 28,
  protein: 5,
  fat: 7,
  fiber: 2
},

{
  name: "Tomato Paniyaram Tamil",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 28,
  protein: 5,
  fat: 6,
  fiber: 3
},

{
  name: "Murungai Keerai Adai",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 25,
  protein: 9,
  fat: 5,
  fiber: 5
},

{
  name: "Keerai Paniyaram",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 26,
  protein: 5,
  fat: 5,
  fiber: 4
},

{
  name: "Keerai Vadai",
  category: "South Indian",
  servingSize: "100 g",
  calories: 280,
  carbs: 30,
  protein: 8,
  fat: 14,
  fiber: 5
},

{
  name: "Paruppu Vadai",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 285,
  carbs: 31,
  protein: 10,
  fat: 13,
  fiber: 6
},

{
  name: "Aama Vadai",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 285,
  carbs: 31,
  protein: 10,
  fat: 13,
  fiber: 6
},

{
  name: "Masala Vadai Tamil",
  category: "South Indian",
  servingSize: "100 g",
  calories: 290,
  carbs: 31,
  protein: 9,
  fat: 15,
  fiber: 5
},

{
  name: "Ulundu Vadai Tamil",
  category: "South Indian",
  servingSize: "100 g",
  calories: 285,
  carbs: 29,
  protein: 9,
  fat: 15,
  fiber: 4
},

{
  name: "Medhu Vadai Tamil",
  category: "South Indian",
  servingSize: "100 g",
  calories: 285,
  carbs: 29,
  protein: 9,
  fat: 15,
  fiber: 4
},

{
  name: "Thayir Vadai Tamil",
  category: "Dairy",
  servingSize: "100 g",
  calories: 175,
  carbs: 20,
  protein: 7,
  fat: 8,
  fiber: 2
},

{
  name: "Sambar Vadai Tamil",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 21,
  protein: 7,
  fat: 5,
  fiber: 3
},

{
  name: "Rasam Vadai",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 20,
  protein: 6,
  fat: 5,
  fiber: 2
},

{
  name: "Bajji",
  category: "South Indian",
  servingSize: "100 g",
  calories: 260,
  carbs: 31,
  protein: 5,
  fat: 13,
  fiber: 3
},

{
  name: "Onion Bajji",
  category: "South Indian",
  servingSize: "100 g",
  calories: 270,
  carbs: 32,
  protein: 5,
  fat: 14,
  fiber: 3
},

{
  name: "Chilli Bajji",
  category: "South Indian",
  servingSize: "100 g",
  calories: 255,
  carbs: 30,
  protein: 4,
  fat: 14,
  fiber: 3
},

{
  name: "Plantain Bajji",
  category: "South Indian",
  servingSize: "100 g",
  calories: 265,
  carbs: 34,
  protein: 3,
  fat: 13,
  fiber: 3
},

{
  name: "Potato Bajji",
  category: "South Indian",
  servingSize: "100 g",
  calories: 270,
  carbs: 36,
  protein: 4,
  fat: 13,
  fiber: 3
},

{
  name: "Brinjal Bajji",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 250,
  carbs: 28,
  protein: 4,
  fat: 13,
  fiber: 4
},

{
  name: "Milagai Bajji",
  category: "South Indian",
  servingSize: "100 g",
  calories: 255,
  carbs: 30,
  protein: 4,
  fat: 14,
  fiber: 3
},

{
  name: "Bonda Soup",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 21,
  protein: 6,
  fat: 5,
  fiber: 3
},

{
  name: "Karnataka Maddur Vada Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 290,
  carbs: 35,
  protein: 6,
  fat: 14,
  fiber: 3
},

{
  name: "Tamil Nadu Puli Kulambu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 105,
  carbs: 13,
  protein: 2,
  fat: 5,
  fiber: 3
},

{
  name: "Tamil Nadu Mor Kulambu",
  category: "Dairy",
  servingSize: "100 g",
  calories: 80,
  carbs: 7,
  protein: 3,
  fat: 5,
  fiber: 1
},

{
  name: "Tamil Nadu Vatha Kulambu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 110,
  carbs: 14,
  protein: 2,
  fat: 5,
  fiber: 3
},

{
  name: "Tamil Nadu Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 10,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Beans Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 11,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Carrot Beans Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 110,
  carbs: 12,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Cabbage Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 100,
  carbs: 10,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Beetroot Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 13,
  protein: 2,
  fat: 6,
  fiber: 4
},

{
  name: "Chow Chow Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 90,
  carbs: 10,
  protein: 2,
  fat: 5,
  fiber: 3
},

{
  name: "Raw Banana Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 125,
  carbs: 21,
  protein: 2,
  fat: 5,
  fiber: 3
},

{
  name: "Potato Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 135,
  carbs: 21,
  protein: 3,
  fat: 5,
  fiber: 3
},

{
  name: "Drumstick Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 100,
  carbs: 10,
  protein: 4,
  fat: 5,
  fiber: 4
},

{
  name: "Snake Gourd Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 85,
  carbs: 9,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Ridge Gourd Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 90,
  carbs: 10,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Cluster Beans Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 12,
  protein: 4,
  fat: 5,
  fiber: 5
},

{
  name: "Kovakkai Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 12,
  protein: 3,
  fat: 5,
  fiber: 4
},

{
  name: "Keerai Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 95,
  carbs: 7,
  protein: 4,
  fat: 6,
  fiber: 4
},

{
  name: "Murungai Keerai Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 8,
  protein: 5,
  fat: 6,
  fiber: 5
},

{
  name: "Agathi Keerai Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 100,
  carbs: 8,
  protein: 5,
  fat: 5,
  fiber: 5
},

{
  name: "Manathakkali Keerai Poriyal",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 95,
  carbs: 7,
  protein: 4,
  fat: 5,
  fiber: 4
},
// ==========================================
// ADDITIONAL ANDHRA & TELANGANA FOODS - BATCH 7
// ==========================================

{
  name: "Andhra Pesarattu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 25,
  protein: 8,
  fat: 4,
  fiber: 4
},

{
  name: "Andhra Upma Pesarattu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 29,
  protein: 7,
  fat: 5,
  fiber: 4
},

{
  name: "Andhra Onion Pesarattu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 26,
  protein: 8,
  fat: 5,
  fiber: 4
},

{
  name: "Andhra Ginger Pesarattu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 26,
  protein: 8,
  fat: 4,
  fiber: 4
},

{
  name: "Andhra Rava Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 185,
  carbs: 29,
  protein: 4,
  fat: 6,
  fiber: 2
},

{
  name: "Andhra Karam Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 195,
  carbs: 29,
  protein: 5,
  fat: 7,
  fiber: 3
},

{
  name: "Andhra Ghee Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 240,
  carbs: 30,
  protein: 5,
  fat: 11,
  fiber: 2
},

{
  name: "Andhra Podi Dosa",
  category: "South Indian",
  servingSize: "100 g",
  calories: 205,
  carbs: 30,
  protein: 6,
  fat: 7,
  fiber: 3
},

{
  name: "Andhra Onion Uttapam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 28,
  protein: 5,
  fat: 5,
  fiber: 3
},

{
  name: "Andhra Tomato Uttapam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 28,
  protein: 5,
  fat: 5,
  fiber: 3
},

{
  name: "Andhra Rava Idli",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 27,
  protein: 5,
  fat: 4,
  fiber: 2
},

{
  name: "Andhra Podi Idli",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 27,
  protein: 5,
  fat: 5,
  fiber: 3
},

{
  name: "Andhra Mini Idli",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 27,
  protein: 5,
  fat: 2,
  fiber: 2
},

{
  name: "Andhra Punugulu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 270,
  carbs: 34,
  protein: 6,
  fat: 13,
  fiber: 3
},

{
  name: "Andhra Mysore Bonda",
  category: "South Indian",
  servingSize: "100 g",
  calories: 275,
  carbs: 31,
  protein: 6,
  fat: 14,
  fiber: 3
},

{
  name: "Andhra Garelu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 285,
  carbs: 29,
  protein: 9,
  fat: 15,
  fiber: 4
},

{
  name: "Andhra Perugu Garelu",
  category: "Dairy",
  servingSize: "100 g",
  calories: 175,
  carbs: 20,
  protein: 7,
  fat: 8,
  fiber: 2
},

{
  name: "Andhra Sambar",
  category: "South Indian",
  servingSize: "100 g",
  calories: 90,
  carbs: 12,
  protein: 4,
  fat: 3,
  fiber: 3
},

{
  name: "Andhra Drumstick Sambar",
  category: "South Indian",
  servingSize: "100 g",
  calories: 85,
  carbs: 11,
  protein: 4,
  fat: 3,
  fiber: 3
},

{
  name: "Andhra Brinjal Sambar",
  category: "South Indian",
  servingSize: "100 g",
  calories: 90,
  carbs: 12,
  protein: 4,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Tomato Rasam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 45,
  carbs: 7,
  protein: 2,
  fat: 1,
  fiber: 2
},

{
  name: "Andhra Pepper Rasam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 40,
  carbs: 6,
  protein: 2,
  fat: 1,
  fiber: 1
},

{
  name: "Andhra Garlic Rasam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 50,
  carbs: 7,
  protein: 2,
  fat: 2,
  fiber: 1
},

{
  name: "Andhra Gongura Rasam",
  category: "South Indian",
  servingSize: "100 g",
  calories: 45,
  carbs: 6,
  protein: 2,
  fat: 1,
  fiber: 2
},

{
  name: "Andhra Chicken Biryani Special",
  category: "Meat",
  servingSize: "100 g",
  calories: 205,
  carbs: 25,
  protein: 10,
  fat: 7,
  fiber: 2
},

{
  name: "Andhra Chicken Fry Special",
  category: "Meat",
  servingSize: "100 g",
  calories: 245,
  carbs: 8,
  protein: 24,
  fat: 13,
  fiber: 1
},

{
  name: "Andhra Chicken Vepudu",
  category: "Meat",
  servingSize: "100 g",
  calories: 240,
  carbs: 7,
  protein: 24,
  fat: 13,
  fiber: 1
},

{
  name: "Andhra Chicken Majestic",
  category: "Meat",
  servingSize: "100 g",
  calories: 255,
  carbs: 12,
  protein: 21,
  fat: 14,
  fiber: 1
},

{
  name: "Andhra Chicken 65",
  category: "Meat",
  servingSize: "100 g",
  calories: 260,
  carbs: 14,
  protein: 20,
  fat: 15,
  fiber: 1
},

{
  name: "Andhra Chicken Roast Special",
  category: "Meat",
  servingSize: "100 g",
  calories: 250,
  carbs: 6,
  protein: 24,
  fat: 14,
  fiber: 1
},

{
  name: "Andhra Kodi Pulusu",
  category: "Meat",
  servingSize: "100 g",
  calories: 175,
  carbs: 6,
  protein: 19,
  fat: 9,
  fiber: 1
},

{
  name: "Andhra Kodi Iguru",
  category: "Meat",
  servingSize: "100 g",
  calories: 190,
  carbs: 7,
  protein: 20,
  fat: 10,
  fiber: 1
},

{
  name: "Andhra Mutton Curry Special",
  category: "Meat",
  servingSize: "100 g",
  calories: 250,
  carbs: 7,
  protein: 20,
  fat: 17,
  fiber: 1
},

{
  name: "Andhra Mutton Iguru",
  category: "Meat",
  servingSize: "100 g",
  calories: 265,
  carbs: 6,
  protein: 20,
  fat: 19,
  fiber: 1
},

{
  name: "Andhra Mutton Pulusu Special",
  category: "Meat",
  servingSize: "100 g",
  calories: 220,
  carbs: 8,
  protein: 19,
  fat: 14,
  fiber: 1
},

{
  name: "Andhra Mutton Keema",
  category: "Meat",
  servingSize: "100 g",
  calories: 255,
  carbs: 5,
  protein: 21,
  fat: 17,
  fiber: 1
},

{
  name: "Andhra Fish Vepudu Special",
  category: "Seafood",
  servingSize: "100 g",
  calories: 215,
  carbs: 8,
  protein: 23,
  fat: 10,
  fiber: 1
},

{
  name: "Andhra Fish Pulusu Special",
  category: "Seafood",
  servingSize: "100 g",
  calories: 145,
  carbs: 6,
  protein: 18,
  fat: 6,
  fiber: 1
},

{
  name: "Andhra Fish Iguru",
  category: "Seafood",
  servingSize: "100 g",
  calories: 170,
  carbs: 7,
  protein: 19,
  fat: 8,
  fiber: 1
},

{
  name: "Andhra Prawn Fry Special",
  category: "Seafood",
  servingSize: "100 g",
  calories: 225,
  carbs: 9,
  protein: 22,
  fat: 11,
  fiber: 1
},

{
  name: "Andhra Royyala Iguru Special",
  category: "Seafood",
  servingSize: "100 g",
  calories: 190,
  carbs: 7,
  protein: 21,
  fat: 9,
  fiber: 1
},

{
  name: "Andhra Royyala Vepudu Special",
  category: "Seafood",
  servingSize: "100 g",
  calories: 220,
  carbs: 8,
  protein: 22,
  fat: 11,
  fiber: 1
},

{
  name: "Andhra Crab Masala",
  category: "Seafood",
  servingSize: "100 g",
  calories: 165,
  carbs: 7,
  protein: 19,
  fat: 7,
  fiber: 1
},

{
  name: "Andhra Egg Masala",
  category: "Eggs",
  servingSize: "100 g",
  calories: 175,
  carbs: 6,
  protein: 10,
  fat: 12,
  fiber: 1
},

{
  name: "Andhra Egg Burji",
  category: "Eggs",
  servingSize: "100 g",
  calories: 175,
  carbs: 4,
  protein: 11,
  fat: 12,
  fiber: 1
},

{
  name: "Andhra Egg Pulusu",
  category: "Eggs",
  servingSize: "100 g",
  calories: 145,
  carbs: 7,
  protein: 9,
  fat: 9,
  fiber: 1
},

{
  name: "Andhra Egg Pepper Fry",
  category: "Eggs",
  servingSize: "100 g",
  calories: 185,
  carbs: 4,
  protein: 11,
  fat: 13,
  fiber: 1
},

{
  name: "Andhra Gutti Vankaya",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 150,
  carbs: 12,
  protein: 3,
  fat: 10,
  fiber: 5
},

{
  name: "Andhra Gutti Dondakaya",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 145,
  carbs: 13,
  protein: 3,
  fat: 9,
  fiber: 4
},

{
  name: "Andhra Gutti Bendakaya",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 140,
  carbs: 12,
  protein: 3,
  fat: 9,
  fiber: 4
},

{
  name: "Andhra Gutti Kakarakaya",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 135,
  carbs: 11,
  protein: 3,
  fat: 8,
  fiber: 5
},

{
  name: "Andhra Aratikaya Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 120,
  carbs: 20,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Andhra Dosakaya Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 85,
  carbs: 10,
  protein: 2,
  fat: 4,
  fiber: 2
},

{
  name: "Andhra Beerakaya Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 80,
  carbs: 9,
  protein: 2,
  fat: 4,
  fiber: 2
},

{
  name: "Andhra Sorakaya Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 75,
  carbs: 9,
  protein: 2,
  fat: 3,
  fiber: 2
},

{
  name: "Andhra Munagakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 95,
  carbs: 10,
  protein: 3,
  fat: 5,
  fiber: 3
},

{
  name: "Andhra Chikkudukaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 125,
  carbs: 13,
  protein: 4,
  fat: 7,
  fiber: 5
},

{
  name: "Andhra Kakarakaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 135,
  carbs: 12,
  protein: 3,
  fat: 8,
  fiber: 5
},

{
  name: "Andhra Aratikaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 155,
  carbs: 23,
  protein: 2,
  fat: 7,
  fiber: 3
},

{
  name: "Andhra Mushroom Vepudu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 135,
  carbs: 8,
  protein: 5,
  fat: 9,
  fiber: 3
},

{
  name: "Andhra Paneer Masala",
  category: "Dairy",
  servingSize: "100 g",
  calories: 215,
  carbs: 8,
  protein: 11,
  fat: 16,
  fiber: 2
},

{
  name: "Andhra Paneer Vepudu",
  category: "Dairy",
  servingSize: "100 g",
  calories: 230,
  carbs: 7,
  protein: 13,
  fat: 17,
  fiber: 2
},

{
  name: "Andhra Peanut Chutney Special",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 320,
  carbs: 13,
  protein: 13,
  fat: 25,
  fiber: 5
},

{
  name: "Andhra Sesame Chutney Special",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 330,
  carbs: 12,
  protein: 10,
  fat: 28,
  fiber: 6
},

{
  name: "Andhra Flaxseed Chutney Special",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 315,
  carbs: 12,
  protein: 11,
  fat: 25,
  fiber: 8
},

{
  name: "Andhra Garlic Chutney",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 12,
  protein: 3,
  fat: 13,
  fiber: 3
},

{
  name: "Andhra Red Chilli Chutney",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 14,
  protein: 3,
  fat: 11,
  fiber: 4
},

{
  name: "Andhra Green Chilli Chutney",
  category: "South Indian",
  servingSize: "100 g",
  calories: 125,
  carbs: 10,
  protein: 2,
  fat: 8,
  fiber: 3
},

{
  name: "Andhra Gongura Pachadi Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 10,
  protein: 3,
  fat: 10,
  fiber: 4
},

{
  name: "Andhra Tomato Pachadi Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 115,
  carbs: 12,
  protein: 2,
  fat: 7,
  fiber: 3
},

{
  name: "Andhra Dosakaya Pachadi Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 105,
  carbs: 9,
  protein: 2,
  fat: 7,
  fiber: 3
},

{
  name: "Andhra Allam Pachadi Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 15,
  protein: 2,
  fat: 10,
  fiber: 3
},

{
  name: "Andhra Nuvvula Podi",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 410,
  carbs: 18,
  protein: 15,
  fat: 31,
  fiber: 8
},

{
  name: "Andhra Kandi Podi",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 385,
  carbs: 42,
  protein: 24,
  fat: 12,
  fiber: 10
},

{
  name: "Andhra Karivepaku Podi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 350,
  carbs: 35,
  protein: 10,
  fat: 19,
  fiber: 9
},

{
  name: "Andhra Idli Podi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 390,
  carbs: 38,
  protein: 17,
  fat: 18,
  fiber: 9
},

{
  name: "Andhra Peanut Podi",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 425,
  carbs: 20,
  protein: 19,
  fat: 32,
  fiber: 7
},

{
  name: "Andhra Gongura Rice Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 31,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Andhra Kandi Podi Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 205,
  carbs: 32,
  protein: 7,
  fat: 6,
  fiber: 3
},

{
  name: "Andhra Nuvvula Podi Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 215,
  carbs: 31,
  protein: 6,
  fat: 8,
  fiber: 3
},

{
  name: "Andhra Avakaya Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 31,
  protein: 3,
  fat: 7,
  fiber: 2
},

{
  name: "Andhra Perugu Annam",
  category: "Dairy",
  servingSize: "100 g",
  calories: 125,
  carbs: 20,
  protein: 4,
  fat: 3,
  fiber: 1
},

{
  name: "Andhra Majjiga Annam",
  category: "Dairy",
  servingSize: "100 g",
  calories: 115,
  carbs: 19,
  protein: 4,
  fat: 2,
  fiber: 1
},

{
  name: "Andhra Pulihora Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 32,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Andhra Coconut Rice Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 195,
  carbs: 31,
  protein: 4,
  fat: 7,
  fiber: 2
},

{
  name: "Andhra Mango Rice Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 32,
  protein: 3,
  fat: 4,
  fiber: 2
},

{
  name: "Andhra Gongura Chicken Special",
  category: "Meat",
  servingSize: "100 g",
  calories: 205,
  carbs: 7,
  protein: 21,
  fat: 11,
  fiber: 2
},

{
  name: "Andhra Gongura Mutton Special",
  category: "Meat",
  servingSize: "100 g",
  calories: 255,
  carbs: 7,
  protein: 19,
  fat: 17,
  fiber: 2
},

{
  name: "Andhra Gongura Fish Special",
  category: "Seafood",
  servingSize: "100 g",
  calories: 175,
  carbs: 6,
  protein: 20,
  fat: 8,
  fiber: 2
},

{
  name: "Andhra Gongura Prawn Special",
  category: "Seafood",
  servingSize: "100 g",
  calories: 185,
  carbs: 6,
  protein: 21,
  fat: 8,
  fiber: 2
},
// ==========================================
// TELANGANA & HYDERABADI FOODS - BATCH 8
// ==========================================

{
  name: "Telangana Sarva Pindi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 235,
  carbs: 29,
  protein: 7,
  fat: 10,
  fiber: 4
},

{
  name: "Telangana Sakinalu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 430,
  carbs: 58,
  protein: 7,
  fat: 19,
  fiber: 3
},

{
  name: "Telangana Garelu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 285,
  carbs: 29,
  protein: 9,
  fat: 15,
  fiber: 4
},

{
  name: "Telangana Jonna Roti",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 215,
  carbs: 43,
  protein: 6,
  fat: 3,
  fiber: 6
},

{
  name: "Telangana Sajja Roti",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 225,
  carbs: 43,
  protein: 6,
  fat: 4,
  fiber: 5
},

{
  name: "Telangana Ragi Roti",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 220,
  carbs: 41,
  protein: 6,
  fat: 4,
  fiber: 5
},

{
  name: "Telangana Jowar Upma",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 26,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Telangana Jonna Upma",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 26,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Telangana Sajja Upma",
  category: "Millets",
  servingSize: "100 g",
  calories: 155,
  carbs: 27,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Telangana Ragi Sangati",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 29,
  protein: 4,
  fat: 2,
  fiber: 4
},

{
  name: "Telangana Jonna Sangati",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 29,
  protein: 4,
  fat: 2,
  fiber: 5
},

{
  name: "Telangana Sajja Sangati",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 29,
  protein: 4,
  fat: 3,
  fiber: 4
},

{
  name: "Telangana Pachi Pulusu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 45,
  carbs: 7,
  protein: 1,
  fat: 1,
  fiber: 1
},

{
  name: "Telangana Tomato Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 115,
  carbs: 15,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Telangana Gongura Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 120,
  carbs: 14,
  protein: 6,
  fat: 4,
  fiber: 4
},

{
  name: "Telangana Palakura Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 110,
  carbs: 13,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Telangana Dosakaya Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 105,
  carbs: 14,
  protein: 6,
  fat: 3,
  fiber: 3
},

{
  name: "Telangana Beerakaya Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 105,
  carbs: 14,
  protein: 6,
  fat: 3,
  fiber: 3
},

{
  name: "Telangana Sorakaya Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 100,
  carbs: 14,
  protein: 6,
  fat: 2,
  fiber: 3
},

{
  name: "Telangana Munagaku Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 115,
  carbs: 14,
  protein: 6,
  fat: 4,
  fiber: 5
},

{
  name: "Telangana Chukkakura Pappu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 115,
  carbs: 13,
  protein: 6,
  fat: 4,
  fiber: 4
},

{
  name: "Telangana Bachali Kura",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 95,
  carbs: 8,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Telangana Thotakura Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 95,
  carbs: 8,
  protein: 4,
  fat: 5,
  fiber: 4
},

{
  name: "Telangana Gongura Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 100,
  carbs: 9,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Telangana Chukkakura Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 95,
  carbs: 8,
  protein: 3,
  fat: 5,
  fiber: 4
},

{
  name: "Telangana Dosakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 85,
  carbs: 10,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Telangana Beerakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 85,
  carbs: 9,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Telangana Sorakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 80,
  carbs: 9,
  protein: 2,
  fat: 3,
  fiber: 3
},

{
  name: "Telangana Dondakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 11,
  protein: 3,
  fat: 5,
  fiber: 4
},

{
  name: "Telangana Bendakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 110,
  carbs: 10,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Telangana Kakarakaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 9,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Telangana Aratikaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 120,
  carbs: 19,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Telangana Vankaya Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 110,
  carbs: 10,
  protein: 2,
  fat: 7,
  fiber: 4
},

{
  name: "Telangana Aloo Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 135,
  carbs: 20,
  protein: 3,
  fat: 5,
  fiber: 3
},

{
  name: "Telangana Tomato Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 90,
  carbs: 10,
  protein: 2,
  fat: 5,
  fiber: 2
},

{
  name: "Telangana Beans Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 11,
  protein: 3,
  fat: 5,
  fiber: 4
},

{
  name: "Telangana Cabbage Curry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 95,
  carbs: 10,
  protein: 3,
  fat: 5,
  fiber: 4
},

{
  name: "Telangana Sorakaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 10,
  protein: 2,
  fat: 6,
  fiber: 3
},

{
  name: "Telangana Dondakaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 125,
  carbs: 12,
  protein: 3,
  fat: 7,
  fiber: 4
},

{
  name: "Telangana Bendakaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 130,
  carbs: 11,
  protein: 3,
  fat: 8,
  fiber: 4
},

{
  name: "Telangana Kakarakaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 135,
  carbs: 11,
  protein: 3,
  fat: 8,
  fiber: 5
},

{
  name: "Telangana Aratikaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 150,
  carbs: 23,
  protein: 2,
  fat: 6,
  fiber: 3
},

{
  name: "Telangana Vankaya Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 145,
  carbs: 12,
  protein: 3,
  fat: 9,
  fiber: 4
},

{
  name: "Telangana Aloo Fry",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 160,
  carbs: 23,
  protein: 3,
  fat: 7,
  fiber: 3
},

{
  name: "Telangana Gutti Vankaya",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 155,
  carbs: 13,
  protein: 3,
  fat: 10,
  fiber: 5
},

{
  name: "Telangana Gutti Dondakaya",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 150,
  carbs: 13,
  protein: 3,
  fat: 9,
  fiber: 4
},

{
  name: "Telangana Gutti Bendakaya",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 150,
  carbs: 12,
  protein: 3,
  fat: 10,
  fiber: 4
},

{
  name: "Telangana Chicken Curry",
  category: "Meat",
  servingSize: "100 g",
  calories: 190,
  carbs: 6,
  protein: 20,
  fat: 10,
  fiber: 1
},

{
  name: "Telangana Chicken Fry",
  category: "Meat",
  servingSize: "100 g",
  calories: 245,
  carbs: 7,
  protein: 24,
  fat: 14,
  fiber: 1
},

{
  name: "Telangana Chicken Vepudu",
  category: "Meat",
  servingSize: "100 g",
  calories: 240,
  carbs: 7,
  protein: 23,
  fat: 14,
  fiber: 1
},

{
  name: "Telangana Chicken Pulusu",
  category: "Meat",
  servingSize: "100 g",
  calories: 175,
  carbs: 7,
  protein: 19,
  fat: 9,
  fiber: 1
},

{
  name: "Telangana Mutton Curry",
  category: "Meat",
  servingSize: "100 g",
  calories: 250,
  carbs: 7,
  protein: 19,
  fat: 17,
  fiber: 1
},

{
  name: "Telangana Mutton Fry",
  category: "Meat",
  servingSize: "100 g",
  calories: 270,
  carbs: 6,
  protein: 20,
  fat: 19,
  fiber: 1
},

{
  name: "Telangana Mutton Pulusu",
  category: "Meat",
  servingSize: "100 g",
  calories: 220,
  carbs: 7,
  protein: 18,
  fat: 14,
  fiber: 1
},

{
  name: "Telangana Fish Curry",
  category: "Seafood",
  servingSize: "100 g",
  calories: 155,
  carbs: 6,
  protein: 19,
  fat: 7,
  fiber: 1
},

{
  name: "Telangana Fish Fry",
  category: "Seafood",
  servingSize: "100 g",
  calories: 215,
  carbs: 8,
  protein: 22,
  fat: 11,
  fiber: 1
},

{
  name: "Telangana Prawn Curry",
  category: "Seafood",
  servingSize: "100 g",
  calories: 175,
  carbs: 7,
  protein: 21,
  fat: 8,
  fiber: 1
},

{
  name: "Telangana Prawn Fry",
  category: "Seafood",
  servingSize: "100 g",
  calories: 220,
  carbs: 8,
  protein: 22,
  fat: 11,
  fiber: 1
},

{
  name: "Telangana Egg Curry",
  category: "Eggs",
  servingSize: "100 g",
  calories: 165,
  carbs: 6,
  protein: 10,
  fat: 11,
  fiber: 1
},

{
  name: "Telangana Egg Fry",
  category: "Eggs",
  servingSize: "100 g",
  calories: 180,
  carbs: 4,
  protein: 11,
  fat: 13,
  fiber: 1
},

{
  name: "Hyderabadi Chicken Biryani Special",
  category: "Meat",
  servingSize: "100 g",
  calories: 210,
  carbs: 26,
  protein: 10,
  fat: 8,
  fiber: 2
},

{
  name: "Hyderabadi Mutton Biryani Special",
  category: "Meat",
  servingSize: "100 g",
  calories: 245,
  carbs: 25,
  protein: 11,
  fat: 12,
  fiber: 2
},

{
  name: "Hyderabadi Egg Biryani",
  category: "Eggs",
  servingSize: "100 g",
  calories: 195,
  carbs: 27,
  protein: 8,
  fat: 6,
  fiber: 2
},

{
  name: "Hyderabadi Vegetable Biryani Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 29,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Hyderabadi Bagara Rice Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 185,
  carbs: 31,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Hyderabadi Khatti Dal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 115,
  carbs: 15,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Hyderabadi Dalcha",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 125,
  carbs: 14,
  protein: 6,
  fat: 4,
  fiber: 4
},

{
  name: "Hyderabadi Mirchi Ka Salan",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 165,
  carbs: 10,
  protein: 3,
  fat: 12,
  fiber: 4
},

{
  name: "Hyderabadi Bagara Baingan",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 165,
  carbs: 11,
  protein: 3,
  fat: 12,
  fiber: 5
},

{
  name: "Hyderabadi Haleem",
  category: "Meat",
  servingSize: "100 g",
  calories: 175,
  carbs: 15,
  protein: 11,
  fat: 8,
  fiber: 3
},

{
  name: "Hyderabadi Marag",
  category: "Meat",
  servingSize: "100 g",
  calories: 135,
  carbs: 5,
  protein: 12,
  fat: 8,
  fiber: 1
},

{
  name: "Hyderabadi Nihari",
  category: "Meat",
  servingSize: "100 g",
  calories: 230,
  carbs: 6,
  protein: 17,
  fat: 16,
  fiber: 1
},

{
  name: "Hyderabadi Dum Pukht Chicken",
  category: "Meat",
  servingSize: "100 g",
  calories: 225,
  carbs: 7,
  protein: 21,
  fat: 13,
  fiber: 1
},

{
  name: "Hyderabadi Chicken Korma",
  category: "Meat",
  servingSize: "100 g",
  calories: 225,
  carbs: 8,
  protein: 19,
  fat: 14,
  fiber: 1
},

{
  name: "Hyderabadi Mutton Korma",
  category: "Meat",
  servingSize: "100 g",
  calories: 255,
  carbs: 8,
  protein: 18,
  fat: 18,
  fiber: 1
},

{
  name: "Hyderabadi Chicken 65",
  category: "Meat",
  servingSize: "100 g",
  calories: 260,
  carbs: 14,
  protein: 20,
  fat: 15,
  fiber: 1
},

{
  name: "Hyderabadi Double Ka Meetha",
  category: "Desserts",
  servingSize: "100 g",
  calories: 285,
  carbs: 39,
  protein: 6,
  fat: 12,
  fiber: 2
},

{
  name: "Hyderabadi Qubani Ka Meetha",
  category: "Desserts",
  servingSize: "100 g",
  calories: 205,
  carbs: 40,
  protein: 2,
  fat: 4,
  fiber: 4
},

{
  name: "Hyderabadi Sheer Khurma",
  category: "Desserts",
  servingSize: "100 g",
  calories: 180,
  carbs: 25,
  protein: 5,
  fat: 7,
  fiber: 2
},

{
  name: "Hyderabadi Phirni",
  category: "Desserts",
  servingSize: "100 g",
  calories: 155,
  carbs: 23,
  protein: 4,
  fat: 5,
  fiber: 1
},

{
  name: "Hyderabadi Badam Halwa",
  category: "Desserts",
  servingSize: "100 g",
  calories: 360,
  carbs: 38,
  protein: 9,
  fat: 21,
  fiber: 4
},

{
  name: "Hyderabadi Double Roti",
  category: "Desserts",
  servingSize: "100 g",
  calories: 275,
  carbs: 40,
  protein: 6,
  fat: 10,
  fiber: 2
},

{
  name: "Telangana Peanut Chutney",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 320,
  carbs: 14,
  protein: 13,
  fat: 25,
  fiber: 5
},

{
  name: "Telangana Sesame Chutney",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 325,
  carbs: 12,
  protein: 10,
  fat: 27,
  fiber: 6
},

{
  name: "Telangana Coconut Chutney",
  category: "South Indian",
  servingSize: "100 g",
  calories: 210,
  carbs: 9,
  protein: 3,
  fat: 19,
  fiber: 4
},

{
  name: "Telangana Gongura Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 10,
  protein: 3,
  fat: 10,
  fiber: 4
},

{
  name: "Telangana Tomato Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 115,
  carbs: 12,
  protein: 2,
  fat: 7,
  fiber: 3
},

{
  name: "Telangana Green Chilli Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 120,
  carbs: 10,
  protein: 2,
  fat: 8,
  fiber: 3
},

{
  name: "Telangana Garlic Pachadi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 12,
  protein: 3,
  fat: 13,
  fiber: 3
},

{
  name: "Telangana Gongura Mutton",
  category: "Meat",
  servingSize: "100 g",
  calories: 255,
  carbs: 7,
  protein: 19,
  fat: 17,
  fiber: 2
},

{
  name: "Telangana Gongura Chicken",
  category: "Meat",
  servingSize: "100 g",
  calories: 205,
  carbs: 7,
  protein: 21,
  fat: 11,
  fiber: 2
},

{
  name: "Telangana Gongura Prawns",
  category: "Seafood",
  servingSize: "100 g",
  calories: 185,
  carbs: 6,
  protein: 21,
  fat: 8,
  fiber: 2
},

{
  name: "Telangana Gongura Fish",
  category: "Seafood",
  servingSize: "100 g",
  calories: 175,
  carbs: 6,
  protein: 20,
  fat: 8,
  fiber: 2
},
// ==========================================
// ADDITIONAL SOUTH INDIAN FOODS - BATCH 9
// ==========================================

{
  name: "Ragi Dosa Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 170,
  carbs: 28,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Ragi Onion Dosa",
  category: "Millets",
  servingSize: "100 g",
  calories: 180,
  carbs: 28,
  protein: 5,
  fat: 5,
  fiber: 4
},

{
  name: "Ragi Podi Dosa",
  category: "Millets",
  servingSize: "100 g",
  calories: 195,
  carbs: 28,
  protein: 6,
  fat: 7,
  fiber: 4
},

{
  name: "Ragi Uttapam",
  category: "Millets",
  servingSize: "100 g",
  calories: 175,
  carbs: 27,
  protein: 6,
  fat: 4,
  fiber: 4
},

{
  name: "Ragi Onion Uttapam",
  category: "Millets",
  servingSize: "100 g",
  calories: 185,
  carbs: 27,
  protein: 6,
  fat: 5,
  fiber: 4
},

{
  name: "Ragi Pesarattu",
  category: "Millets",
  servingSize: "100 g",
  calories: 175,
  carbs: 25,
  protein: 8,
  fat: 4,
  fiber: 5
},

{
  name: "Ragi Adai",
  category: "Millets",
  servingSize: "100 g",
  calories: 185,
  carbs: 28,
  protein: 7,
  fat: 5,
  fiber: 5
},

{
  name: "Ragi Vegetable Adai",
  category: "Millets",
  servingSize: "100 g",
  calories: 175,
  carbs: 26,
  protein: 7,
  fat: 5,
  fiber: 5
},

{
  name: "Ragi Paniyaram",
  category: "Millets",
  servingSize: "100 g",
  calories: 180,
  carbs: 28,
  protein: 5,
  fat: 5,
  fiber: 4
},

{
  name: "Ragi Kara Paniyaram",
  category: "Millets",
  servingSize: "100 g",
  calories: 185,
  carbs: 27,
  protein: 5,
  fat: 6,
  fiber: 4
},

{
  name: "Ragi Upma Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 4,
  fat: 4,
  fiber: 4
},

{
  name: "Ragi Vegetable Upma",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Ragi Pongal Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 155,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Ragi Ven Pongal",
  category: "Millets",
  servingSize: "100 g",
  calories: 160,
  carbs: 24,
  protein: 5,
  fat: 5,
  fiber: 4
},

{
  name: "Ragi Sweet Pongal",
  category: "Desserts",
  servingSize: "100 g",
  calories: 205,
  carbs: 35,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Ragi Kesari",
  category: "Desserts",
  servingSize: "100 g",
  calories: 240,
  carbs: 40,
  protein: 4,
  fat: 8,
  fiber: 3
},

{
  name: "Ragi Halwa",
  category: "Desserts",
  servingSize: "100 g",
  calories: 250,
  carbs: 38,
  protein: 5,
  fat: 9,
  fiber: 4
},

{
  name: "Ragi Ladoo",
  category: "Desserts",
  servingSize: "100 g",
  calories: 390,
  carbs: 55,
  protein: 8,
  fat: 15,
  fiber: 5
},

{
  name: "Ragi Murukku",
  category: "Millets",
  servingSize: "100 g",
  calories: 430,
  carbs: 55,
  protein: 8,
  fat: 19,
  fiber: 5
},

{
  name: "Ragi Vada",
  category: "Millets",
  servingSize: "100 g",
  calories: 275,
  carbs: 34,
  protein: 7,
  fat: 13,
  fiber: 5
},

{
  name: "Ragi Pakoda",
  category: "Millets",
  servingSize: "100 g",
  calories: 290,
  carbs: 35,
  protein: 6,
  fat: 15,
  fiber: 5
},

{
  name: "Ragi Roti Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 220,
  carbs: 41,
  protein: 6,
  fat: 4,
  fiber: 5
},

{
  name: "Ragi Chapati",
  category: "Millets",
  servingSize: "100 g",
  calories: 215,
  carbs: 40,
  protein: 6,
  fat: 4,
  fiber: 5
},

{
  name: "Jowar Dosa Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 5,
  fat: 4,
  fiber: 5
},

{
  name: "Jowar Onion Dosa",
  category: "Millets",
  servingSize: "100 g",
  calories: 185,
  carbs: 30,
  protein: 5,
  fat: 5,
  fiber: 5
},

{
  name: "Jowar Pesarattu",
  category: "Millets",
  servingSize: "100 g",
  calories: 180,
  carbs: 28,
  protein: 7,
  fat: 4,
  fiber: 5
},

{
  name: "Jowar Uttapam",
  category: "Millets",
  servingSize: "100 g",
  calories: 180,
  carbs: 29,
  protein: 5,
  fat: 5,
  fiber: 5
},

{
  name: "Jowar Roti Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 215,
  carbs: 43,
  protein: 6,
  fat: 3,
  fiber: 6
},

{
  name: "Jowar Bhakri",
  category: "Indian Breads",
  servingSize: "100 g",
  calories: 220,
  carbs: 43,
  protein: 7,
  fat: 3,
  fiber: 6
},

{
  name: "Jowar Upma Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 26,
  protein: 5,
  fat: 4,
  fiber: 5
},

{
  name: "Jowar Pongal",
  category: "Millets",
  servingSize: "100 g",
  calories: 155,
  carbs: 25,
  protein: 5,
  fat: 4,
  fiber: 5
},

{
  name: "Jowar Idli",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Jowar Paniyaram",
  category: "Millets",
  servingSize: "100 g",
  calories: 175,
  carbs: 27,
  protein: 5,
  fat: 5,
  fiber: 4
},

{
  name: "Bajra Dosa Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 180,
  carbs: 30,
  protein: 5,
  fat: 5,
  fiber: 4
},

{
  name: "Bajra Pesarattu",
  category: "Millets",
  servingSize: "100 g",
  calories: 180,
  carbs: 28,
  protein: 7,
  fat: 5,
  fiber: 5
},

{
  name: "Bajra Uttapam",
  category: "Millets",
  servingSize: "100 g",
  calories: 180,
  carbs: 29,
  protein: 5,
  fat: 5,
  fiber: 5
},

{
  name: "Bajra Idli",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 25,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Bajra Upma Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 155,
  carbs: 27,
  protein: 5,
  fat: 4,
  fiber: 5
},

{
  name: "Bajra Pongal",
  category: "Millets",
  servingSize: "100 g",
  calories: 160,
  carbs: 26,
  protein: 5,
  fat: 4,
  fiber: 5
},

{
  name: "Bajra Roti South Indian",
  category: "Millets",
  servingSize: "100 g",
  calories: 220,
  carbs: 42,
  protein: 7,
  fat: 4,
  fiber: 5
},

{
  name: "Foxtail Millet Upma Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Foxtail Millet Idli",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Foxtail Millet Pesarattu",
  category: "Millets",
  servingSize: "100 g",
  calories: 175,
  carbs: 27,
  protein: 7,
  fat: 4,
  fiber: 5
},

{
  name: "Foxtail Millet Pongal Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 155,
  carbs: 25,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Foxtail Millet Khichdi South Indian",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 23,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Little Millet Upma Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Little Millet Idli Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Little Millet Pongal Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Little Millet Pesarattu",
  category: "Millets",
  servingSize: "100 g",
  calories: 170,
  carbs: 26,
  protein: 7,
  fat: 4,
  fiber: 5
},

{
  name: "Kodo Millet Upma Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Kodo Millet Idli Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Kodo Millet Pongal Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Barnyard Millet Upma Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Barnyard Millet Idli Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 23,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Barnyard Millet Pongal Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Barnyard Millet Pesarattu",
  category: "Millets",
  servingSize: "100 g",
  calories: 170,
  carbs: 26,
  protein: 7,
  fat: 4,
  fiber: 5
},

{
  name: "Samai Pongal Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Samai Idli Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Samai Pesarattu",
  category: "Millets",
  servingSize: "100 g",
  calories: 170,
  carbs: 26,
  protein: 7,
  fat: 4,
  fiber: 5
},

{
  name: "Thinai Pongal Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 155,
  carbs: 25,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Thinai Upma Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 4,
  fat: 4,
  fiber: 4
},

{
  name: "Thinai Idli Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Thinai Pesarattu",
  category: "Millets",
  servingSize: "100 g",
  calories: 170,
  carbs: 26,
  protein: 7,
  fat: 4,
  fiber: 5
},

{
  name: "Kuthiraivali Pongal Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Kuthiraivali Idli Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Kuthiraivali Upma Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 4,
  fat: 4,
  fiber: 4
},

{
  name: "Kuthiraivali Pesarattu",
  category: "Millets",
  servingSize: "100 g",
  calories: 170,
  carbs: 26,
  protein: 7,
  fat: 4,
  fiber: 5
},

{
  name: "Millet Vegetable Khichdi",
  category: "Millets",
  servingSize: "100 g",
  calories: 135,
  carbs: 22,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Millet Dal Khichdi South Indian",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 22,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Millet Lemon Rice",
  category: "Millets",
  servingSize: "100 g",
  calories: 170,
  carbs: 30,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Millet Coconut Rice",
  category: "Millets",
  servingSize: "100 g",
  calories: 185,
  carbs: 29,
  protein: 4,
  fat: 6,
  fiber: 3
},

{
  name: "Millet Tomato Rice",
  category: "Millets",
  servingSize: "100 g",
  calories: 165,
  carbs: 29,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Millet Curd Rice",
  category: "Dairy",
  servingSize: "100 g",
  calories: 125,
  carbs: 20,
  protein: 4,
  fat: 3,
  fiber: 2
},

{
  name: "Millet Pongal",
  category: "Millets",
  servingSize: "100 g",
  calories: 155,
  carbs: 25,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Millet Sweet Pongal Special",
  category: "Desserts",
  servingSize: "100 g",
  calories: 210,
  carbs: 36,
  protein: 4,
  fat: 5,
  fiber: 3
},
// ==========================================
// SOUTH INDIAN TRADITIONAL FOODS - BATCH 10
// ==========================================

{
  name: "Mamidikaya Pulusu Special",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 95,
  carbs: 14,
  protein: 2,
  fat: 3,
  fiber: 2
},

{
  name: "Mukkala Pulusu Special",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 100,
  carbs: 14,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Gummadikaya Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 90,
  carbs: 13,
  protein: 2,
  fat: 3,
  fiber: 3
},

{
  name: "Beerakaya Pulusu Special",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 80,
  carbs: 10,
  protein: 2,
  fat: 3,
  fiber: 3
},

{
  name: "Dosakaya Pulusu Special",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 85,
  carbs: 11,
  protein: 2,
  fat: 3,
  fiber: 3
},

{
  name: "Vankaya Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 12,
  protein: 2,
  fat: 5,
  fiber: 4
},

{
  name: "Bendakaya Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 11,
  protein: 3,
  fat: 5,
  fiber: 4
},

{
  name: "Chikkudukaya Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 110,
  carbs: 13,
  protein: 4,
  fat: 5,
  fiber: 5
},

{
  name: "Aratikaya Pulusu Special",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 120,
  carbs: 20,
  protein: 2,
  fat: 4,
  fiber: 3
},

{
  name: "Kakarakaya Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 95,
  carbs: 10,
  protein: 3,
  fat: 4,
  fiber: 4
},

{
  name: "Munagakaya Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 90,
  carbs: 10,
  protein: 3,
  fat: 4,
  fiber: 4
},

{
  name: "Tomato Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 70,
  carbs: 9,
  protein: 2,
  fat: 3,
  fiber: 2
},

{
  name: "Potato Pulusu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 125,
  carbs: 20,
  protein: 3,
  fat: 4,
  fiber: 3
},

{
  name: "Chow Chow Kootu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 12,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Carrot Kootu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 110,
  carbs: 13,
  protein: 4,
  fat: 5,
  fiber: 4
},

{
  name: "Sorakaya Kootu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 95,
  carbs: 10,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Keerai Kootu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 9,
  protein: 5,
  fat: 5,
  fiber: 4
},

{
  name: "Paruppu Keerai",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 110,
  carbs: 13,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Murungai Keerai Kootu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 115,
  carbs: 12,
  protein: 6,
  fat: 4,
  fiber: 5
},

{
  name: "Pasi Paruppu Kootu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 120,
  carbs: 15,
  protein: 6,
  fat: 4,
  fiber: 4
},

{
  name: "Chow Chow Kadalai Paruppu Kootu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 125,
  carbs: 16,
  protein: 6,
  fat: 4,
  fiber: 4
},

{
  name: "Pumpkin Kootu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 110,
  carbs: 15,
  protein: 4,
  fat: 4,
  fiber: 4
},

{
  name: "Snake Gourd Kootu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 95,
  carbs: 10,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Ash Gourd Kootu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 90,
  carbs: 9,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Raw Banana Kootu",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 120,
  carbs: 18,
  protein: 4,
  fat: 4,
  fiber: 4
},

{
  name: "Avial Special Tamil",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 125,
  carbs: 11,
  protein: 3,
  fat: 8,
  fiber: 4
},

{
  name: "Mixed Vegetable Avial",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 120,
  carbs: 11,
  protein: 3,
  fat: 7,
  fiber: 4
},

{
  name: "Raw Banana Avial",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 125,
  carbs: 17,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Drumstick Avial",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 115,
  carbs: 10,
  protein: 4,
  fat: 7,
  fiber: 4
},

{
  name: "Pineapple Avial",
  category: "Fruits",
  servingSize: "100 g",
  calories: 105,
  carbs: 14,
  protein: 2,
  fat: 6,
  fiber: 3
},

{
  name: "Kerala Kootu Curry Special",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 125,
  carbs: 16,
  protein: 4,
  fat: 5,
  fiber: 5
},

{
  name: "Kerala Erissery Special",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 135,
  carbs: 18,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Pumpkin Erissery",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 130,
  carbs: 18,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Raw Banana Erissery",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 140,
  carbs: 20,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Chena Erissery",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 135,
  carbs: 19,
  protein: 3,
  fat: 6,
  fiber: 4
},

{
  name: "Kerala Olan",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 105,
  carbs: 12,
  protein: 2,
  fat: 6,
  fiber: 3
},

{
  name: "Ash Gourd Olan",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 90,
  carbs: 8,
  protein: 2,
  fat: 5,
  fiber: 3
},

{
  name: "Kerala Pachadi",
  category: "Dairy",
  servingSize: "100 g",
  calories: 110,
  carbs: 9,
  protein: 3,
  fat: 7,
  fiber: 2
},

{
  name: "Cucumber Pachadi Kerala",
  category: "Dairy",
  servingSize: "100 g",
  calories: 85,
  carbs: 7,
  protein: 3,
  fat: 5,
  fiber: 2
},

{
  name: "Cabbage Pachadi Kerala",
  category: "Dairy",
  servingSize: "100 g",
  calories: 100,
  carbs: 9,
  protein: 3,
  fat: 6,
  fiber: 3
},

{
  name: "Carrot Pachadi Kerala",
  category: "Dairy",
  servingSize: "100 g",
  calories: 105,
  carbs: 10,
  protein: 3,
  fat: 6,
  fiber: 3
},

{
  name: "Beetroot Pachadi Special",
  category: "Dairy",
  servingSize: "100 g",
  calories: 105,
  carbs: 11,
  protein: 3,
  fat: 6,
  fiber: 3
},

{
  name: "Mango Pachadi Tamil",
  category: "Fruits",
  servingSize: "100 g",
  calories: 115,
  carbs: 18,
  protein: 2,
  fat: 4,
  fiber: 2
},

{
  name: "Pineapple Pachadi Special",
  category: "Fruits",
  servingSize: "100 g",
  calories: 110,
  carbs: 17,
  protein: 2,
  fat: 4,
  fiber: 2
},

{
  name: "Banana Pachadi",
  category: "Fruits",
  servingSize: "100 g",
  calories: 120,
  carbs: 19,
  protein: 2,
  fat: 4,
  fiber: 2
},

{
  name: "Tomato Thokku",
  category: "South Indian",
  servingSize: "100 g",
  calories: 135,
  carbs: 14,
  protein: 2,
  fat: 8,
  fiber: 3
},

{
  name: "Mango Thokku",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 17,
  protein: 2,
  fat: 8,
  fiber: 3
},

{
  name: "Ginger Thokku",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 18,
  protein: 2,
  fat: 9,
  fiber: 3
},

{
  name: "Curry Leaf Thokku",
  category: "South Indian",
  servingSize: "100 g",
  calories: 150,
  carbs: 12,
  protein: 4,
  fat: 10,
  fiber: 5
},

{
  name: "Coriander Thokku",
  category: "South Indian",
  servingSize: "100 g",
  calories: 135,
  carbs: 11,
  protein: 3,
  fat: 8,
  fiber: 4
},

{
  name: "Mint Thokku",
  category: "South Indian",
  servingSize: "100 g",
  calories: 130,
  carbs: 10,
  protein: 3,
  fat: 8,
  fiber: 4
},

{
  name: "Nellikai Thokku",
  category: "Fruits",
  servingSize: "100 g",
  calories: 125,
  carbs: 17,
  protein: 2,
  fat: 6,
  fiber: 4
},

{
  name: "Pudina Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Coriander Rice South Indian",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Curry Leaf Rice Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 31,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Mint Rice South Indian",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Tamarind Rice Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 32,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Sesame Rice Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 205,
  carbs: 31,
  protein: 6,
  fat: 7,
  fiber: 3
},

{
  name: "Pepper Rice South Indian",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 31,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Garlic Rice South Indian",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 31,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Onion Rice South Indian",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 31,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Vegetable Coconut Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 185,
  carbs: 29,
  protein: 4,
  fat: 6,
  fiber: 3
},

{
  name: "Vegetable Lemon Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Vegetable Tamarind Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 31,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Coconut Milk Rice Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 30,
  protein: 4,
  fat: 6,
  fiber: 2
},

{
  name: "Tomato Coconut Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 30,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Curd Rice Special South Indian",
  category: "Dairy",
  servingSize: "100 g",
  calories: 125,
  carbs: 20,
  protein: 4,
  fat: 3,
  fiber: 1
},

{
  name: "Pomegranate Curd Rice",
  category: "Dairy",
  servingSize: "100 g",
  calories: 135,
  carbs: 21,
  protein: 4,
  fat: 3,
  fiber: 2
},

{
  name: "Mango Curd Rice Special",
  category: "Dairy",
  servingSize: "100 g",
  calories: 140,
  carbs: 23,
  protein: 4,
  fat: 3,
  fiber: 2
},

{
  name: "Beetroot Curd Rice",
  category: "Dairy",
  servingSize: "100 g",
  calories: 130,
  carbs: 21,
  protein: 4,
  fat: 3,
  fiber: 2
},

{
  name: "Carrot Curd Rice",
  category: "Dairy",
  servingSize: "100 g",
  calories: 130,
  carbs: 21,
  protein: 4,
  fat: 3,
  fiber: 2
},

{
  name: "Cucumber Curd Rice",
  category: "Dairy",
  servingSize: "100 g",
  calories: 120,
  carbs: 19,
  protein: 4,
  fat: 3,
  fiber: 2
},

{
  name: "Pongal With Vegetables",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Pepper Pongal Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 160,
  carbs: 24,
  protein: 5,
  fat: 5,
  fiber: 3
},

{
  name: "Ghee Pongal Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 25,
  protein: 5,
  fat: 8,
  fiber: 2
},

{
  name: "Cashew Pongal",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 205,
  carbs: 25,
  protein: 5,
  fat: 9,
  fiber: 2
},

{
  name: "Kalkandu Pongal Special",
  category: "Desserts",
  servingSize: "100 g",
  calories: 215,
  carbs: 36,
  protein: 4,
  fat: 6,
  fiber: 2
},

{
  name: "Jaggery Pongal Special",
  category: "Desserts",
  servingSize: "100 g",
  calories: 210,
  carbs: 36,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Coconut Pongal",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 27,
  protein: 4,
  fat: 7,
  fiber: 3
},

{
  name: "Milagu Pongal",
  category: "South Indian",
  servingSize: "100 g",
  calories: 160,
  carbs: 24,
  protein: 5,
  fat: 5,
  fiber: 3
},

{
  name: "Ven Pongal Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 155,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Sakkarai Pongal Special",
  category: "Desserts",
  servingSize: "100 g",
  calories: 215,
  carbs: 37,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Paal Pongal",
  category: "Dairy",
  servingSize: "100 g",
  calories: 175,
  carbs: 27,
  protein: 5,
  fat: 5,
  fiber: 1
},

{
  name: "Puli Pongal",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 28,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Kollu Rasam",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 55,
  carbs: 8,
  protein: 3,
  fat: 1,
  fiber: 2
},

{
  name: "Kollu Kuzhambu",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 105,
  carbs: 14,
  protein: 6,
  fat: 3,
  fiber: 5
},

{
  name: "Kollu Dal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 120,
  carbs: 17,
  protein: 7,
  fat: 3,
  fiber: 6
},

{
  name: "Kollu Sundal Special",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 165,
  carbs: 24,
  protein: 9,
  fat: 4,
  fiber: 7
},

{
  name: "Green Gram Sundal Special",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 155,
  carbs: 23,
  protein: 9,
  fat: 3,
  fiber: 6
},

{
  name: "Black Chickpea Sundal Special",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 170,
  carbs: 25,
  protein: 9,
  fat: 4,
  fiber: 7
},

{
  name: "White Chickpea Sundal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 165,
  carbs: 25,
  protein: 9,
  fat: 4,
  fiber: 7
},

{
  name: "Peanut Sundal Special",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 280,
  carbs: 16,
  protein: 13,
  fat: 20,
  fiber: 6
},

{
  name: "Corn Sundal Special",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Karamani Sundal Special",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 155,
  carbs: 24,
  protein: 8,
  fat: 3,
  fiber: 7
},

{
  name: "Avarekalu Sundal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 150,
  carbs: 22,
  protein: 8,
  fat: 4,
  fiber: 6
},

{
  name: "Moong Dal Sundal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 150,
  carbs: 23,
  protein: 9,
  fat: 3,
  fiber: 6
},

{
  name: "Masala Corn South Indian",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 150,
  carbs: 25,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Boiled Groundnuts",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 318,
  carbs: 16,
  protein: 13,
  fat: 22,
  fiber: 8
},

{
  name: "Boiled Green Peas",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 125,
  carbs: 23,
  protein: 8,
  fat: 1,
  fiber: 6
},

{
  name: "Boiled Black Chickpeas",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 164,
  carbs: 27,
  protein: 9,
  fat: 3,
  fiber: 8
},

{
  name: "Boiled Cowpeas",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 150,
  carbs: 25,
  protein: 8,
  fat: 2,
  fiber: 6
},

{
  name: "Boiled Horse Gram",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 9,
  fat: 2,
  fiber: 7
},

{
  name: "Boiled Moong Beans",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 105,
  carbs: 19,
  protein: 7,
  fat: 1,
  fiber: 7
},

{
  name: "Boiled Toor Dal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 120,
  carbs: 20,
  protein: 7,
  fat: 2,
  fiber: 5
},

{
  name: "Boiled Masoor Dal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 115,
  carbs: 20,
  protein: 9,
  fat: 1,
  fiber: 8
},

{
  name: "Boiled Urad Dal",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 120,
  carbs: 18,
  protein: 9,
  fat: 2,
  fiber: 5
},
// ==========================================
// SOUTH INDIAN FOODS - BATCH 11
// ==========================================

{
  name: "Andhra Gongura Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 185,
  carbs: 31,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Andhra Tomato Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Andhra Lemon Rice Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 31,
  protein: 4,
  fat: 5,
  fiber: 2
},

{
  name: "Andhra Coconut Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 190,
  carbs: 30,
  protein: 4,
  fat: 6,
  fiber: 3
},

{
  name: "Andhra Mango Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 31,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Andhra Sesame Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 205,
  carbs: 30,
  protein: 6,
  fat: 7,
  fiber: 3
},

{
  name: "Andhra Curry Leaf Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 31,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Andhra Pudina Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Andhra Coriander Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 30,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Andhra Pulusu Rice",
  category: "South Indian",
  servingSize: "100 g",
  calories: 165,
  carbs: 29,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Andhra Perugu Annam Special",
  category: "Dairy",
  servingSize: "100 g",
  calories: 125,
  carbs: 20,
  protein: 4,
  fat: 3,
  fiber: 1
},

{
  name: "Andhra Daddojanam",
  category: "Dairy",
  servingSize: "100 g",
  calories: 130,
  carbs: 20,
  protein: 4,
  fat: 4,
  fiber: 1
},

{
  name: "Andhra Majjiga Annam",
  category: "Dairy",
  servingSize: "100 g",
  calories: 115,
  carbs: 19,
  protein: 4,
  fat: 2,
  fiber: 1
},

{
  name: "Andhra Sambar Rice Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 3
},

{
  name: "Andhra Dal Rice",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 150,
  carbs: 25,
  protein: 6,
  fat: 3,
  fiber: 3
},

{
  name: "Mudda Pappu Annam",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 6,
  fat: 3,
  fiber: 3
},

{
  name: "Pappu Charu Annam",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 135,
  carbs: 23,
  protein: 5,
  fat: 3,
  fiber: 3
},

{
  name: "Tomato Pappu Annam",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 140,
  carbs: 23,
  protein: 6,
  fat: 3,
  fiber: 3
},

{
  name: "Gongura Pappu Annam",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 145,
  carbs: 23,
  protein: 6,
  fat: 4,
  fiber: 4
},

{
  name: "Mamidikaya Pappu Annam",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 6,
  fat: 3,
  fiber: 3
},

{
  name: "Dosakaya Pappu Annam",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 135,
  carbs: 22,
  protein: 6,
  fat: 3,
  fiber: 3
},

{
  name: "Beerakaya Pappu Annam",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 135,
  carbs: 22,
  protein: 6,
  fat: 3,
  fiber: 3
},

{
  name: "Palakura Pappu Annam",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 140,
  carbs: 22,
  protein: 7,
  fat: 3,
  fiber: 4
},

{
  name: "Munagaku Pappu Annam",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 145,
  carbs: 22,
  protein: 7,
  fat: 4,
  fiber: 4
},

{
  name: "Sorakaya Pappu Annam",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 135,
  carbs: 22,
  protein: 6,
  fat: 3,
  fiber: 3
},

{
  name: "Cabbage Pappu Annam",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 140,
  carbs: 23,
  protein: 6,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Avakaya",
  category: "South Indian",
  servingSize: "30 g",
  calories: 75,
  carbs: 4,
  protein: 1,
  fat: 6,
  fiber: 2
},

{
  name: "Andhra Gongura Pickle Special",
  category: "South Indian",
  servingSize: "30 g",
  calories: 65,
  carbs: 4,
  protein: 1,
  fat: 5,
  fiber: 2
},

{
  name: "Andhra Tomato Pickle Special",
  category: "South Indian",
  servingSize: "30 g",
  calories: 55,
  carbs: 5,
  protein: 1,
  fat: 4,
  fiber: 1
},

{
  name: "Andhra Green Chilli Pickle",
  category: "South Indian",
  servingSize: "30 g",
  calories: 60,
  carbs: 4,
  protein: 1,
  fat: 5,
  fiber: 1
},

{
  name: "Andhra Ginger Pickle Special",
  category: "South Indian",
  servingSize: "30 g",
  calories: 65,
  carbs: 5,
  protein: 1,
  fat: 5,
  fiber: 1
},

{
  name: "Andhra Usirikaya Pickle",
  category: "Fruits",
  servingSize: "30 g",
  calories: 50,
  carbs: 5,
  protein: 1,
  fat: 3,
  fiber: 2
},

{
  name: "Andhra Chintakaya Pickle",
  category: "Fruits",
  servingSize: "30 g",
  calories: 55,
  carbs: 6,
  protein: 1,
  fat: 3,
  fiber: 2
},

{
  name: "Andhra Garlic Pickle",
  category: "South Indian",
  servingSize: "30 g",
  calories: 70,
  carbs: 5,
  protein: 1,
  fat: 6,
  fiber: 1
},

{
  name: "Andhra Gongura Chutney",
  category: "South Indian",
  servingSize: "100 g",
  calories: 125,
  carbs: 9,
  protein: 3,
  fat: 8,
  fiber: 4
},

{
  name: "Andhra Peanut Chutney",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 290,
  carbs: 14,
  protein: 12,
  fat: 23,
  fiber: 5
},

{
  name: "Andhra Sesame Chutney",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 300,
  carbs: 12,
  protein: 10,
  fat: 25,
  fiber: 6
},

{
  name: "Andhra Flaxseed Chutney",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 315,
  carbs: 10,
  protein: 12,
  fat: 27,
  fiber: 8
},

{
  name: "Andhra Dry Coconut Chutney",
  category: "Nuts & Seeds",
  servingSize: "100 g",
  calories: 310,
  carbs: 15,
  protein: 6,
  fat: 28,
  fiber: 7
},

{
  name: "Andhra Kandi Podi Special",
  category: "Pulses & Legumes",
  servingSize: "30 g",
  calories: 125,
  carbs: 12,
  protein: 7,
  fat: 6,
  fiber: 4
},

{
  name: "Andhra Nuvvula Podi Special",
  category: "Nuts & Seeds",
  servingSize: "30 g",
  calories: 150,
  carbs: 7,
  protein: 5,
  fat: 11,
  fiber: 3
},

{
  name: "Andhra Karivepaku Podi Special",
  category: "South Indian",
  servingSize: "30 g",
  calories: 115,
  carbs: 8,
  protein: 3,
  fat: 8,
  fiber: 3
},

{
  name: "Andhra Peanut Podi Special",
  category: "Nuts & Seeds",
  servingSize: "30 g",
  calories: 145,
  carbs: 6,
  protein: 6,
  fat: 11,
  fiber: 3
},

{
  name: "Andhra Idli Podi Special",
  category: "Pulses & Legumes",
  servingSize: "30 g",
  calories: 120,
  carbs: 11,
  protein: 5,
  fat: 6,
  fiber: 3
},

{
  name: "Andhra Garlic Podi",
  category: "South Indian",
  servingSize: "30 g",
  calories: 125,
  carbs: 9,
  protein: 4,
  fat: 8,
  fiber: 3
},

{
  name: "Andhra Curry Leaf Podi",
  category: "South Indian",
  servingSize: "30 g",
  calories: 115,
  carbs: 8,
  protein: 3,
  fat: 8,
  fiber: 3
},

{
  name: "Andhra Tomato Podi",
  category: "South Indian",
  servingSize: "30 g",
  calories: 105,
  carbs: 10,
  protein: 3,
  fat: 6,
  fiber: 2
},

{
  name: "Andhra Gongura Podi",
  category: "South Indian",
  servingSize: "30 g",
  calories: 110,
  carbs: 9,
  protein: 3,
  fat: 7,
  fiber: 3
},

{
  name: "Andhra Pesarattu Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 170,
  carbs: 25,
  protein: 9,
  fat: 4,
  fiber: 5
},

{
  name: "Andhra Onion Pesarattu Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 180,
  carbs: 26,
  protein: 9,
  fat: 5,
  fiber: 5
},

{
  name: "Andhra Ginger Pesarattu Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 26,
  protein: 9,
  fat: 4,
  fiber: 5
},

{
  name: "Andhra Upma Pesarattu Special",
  category: "South Indian",
  servingSize: "150 g",
  calories: 245,
  carbs: 38,
  protein: 8,
  fat: 7,
  fiber: 5
},

{
  name: "Andhra Punugulu Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 250,
  carbs: 34,
  protein: 7,
  fat: 10,
  fiber: 3
},

{
  name: "Andhra Garelu Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 280,
  carbs: 32,
  protein: 10,
  fat: 13,
  fiber: 5
},

{
  name: "Andhra Perugu Garelu Special",
  category: "Dairy",
  servingSize: "100 g",
  calories: 220,
  carbs: 25,
  protein: 8,
  fat: 10,
  fiber: 4
},

{
  name: "Andhra Minapa Garelu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 275,
  carbs: 31,
  protein: 10,
  fat: 13,
  fiber: 5
},

{
  name: "Andhra Punukulu",
  category: "South Indian",
  servingSize: "100 g",
  calories: 240,
  carbs: 35,
  protein: 7,
  fat: 9,
  fiber: 3
},

{
  name: "Andhra Bonda Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 265,
  carbs: 35,
  protein: 6,
  fat: 11,
  fiber: 3
},

{
  name: "Andhra Karam Idli",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 5,
  fat: 3,
  fiber: 2
},

{
  name: "Andhra Ghee Idli",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 25,
  protein: 5,
  fat: 7,
  fiber: 2
},

{
  name: "Andhra Butter Idli",
  category: "Dairy",
  servingSize: "100 g",
  calories: 180,
  carbs: 25,
  protein: 5,
  fat: 8,
  fiber: 2
},

{
  name: "Andhra Rava Upma Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 23,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Andhra Vegetable Upma",
  category: "South Indian",
  servingSize: "100 g",
  calories: 135,
  carbs: 21,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Andhra Tomato Upma Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 140,
  carbs: 22,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Andhra Lemon Upma",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 23,
  protein: 4,
  fat: 4,
  fiber: 2
},

{
  name: "Andhra Tamarind Upma",
  category: "South Indian",
  servingSize: "100 g",
  calories: 150,
  carbs: 24,
  protein: 4,
  fat: 4,
  fiber: 3
},

{
  name: "Andhra Vegetable Pulao Special",
  category: "South Indian",
  servingSize: "100 g",
  calories: 175,
  carbs: 28,
  protein: 4,
  fat: 5,
  fiber: 3
},

{
  name: "Andhra Chicken Pulao Special",
  category: "Meat",
  servingSize: "100 g",
  calories: 210,
  carbs: 24,
  protein: 12,
  fat: 8,
  fiber: 2
},

{
  name: "Andhra Mutton Pulao Special",
  category: "Meat",
  servingSize: "100 g",
  calories: 230,
  carbs: 23,
  protein: 12,
  fat: 11,
  fiber: 2
},

{
  name: "Andhra Egg Pulao",
  category: "Eggs",
  servingSize: "100 g",
  calories: 195,
  carbs: 25,
  protein: 8,
  fat: 7,
  fiber: 2
},

{
  name: "Andhra Paneer Pulao",
  category: "Dairy",
  servingSize: "100 g",
  calories: 205,
  carbs: 25,
  protein: 8,
  fat: 8,
  fiber: 2
},

{
  name: "Andhra Mushroom Pulao",
  category: "Vegetables",
  servingSize: "100 g",
  calories: 175,
  carbs: 27,
  protein: 6,
  fat: 5,
  fiber: 3
},

{
  name: "Andhra Vegetable Khichdi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 135,
  carbs: 21,
  protein: 5,
  fat: 3,
  fiber: 3
},

{
  name: "Andhra Moong Dal Khichdi",
  category: "Pulses & Legumes",
  servingSize: "100 g",
  calories: 130,
  carbs: 20,
  protein: 6,
  fat: 3,
  fiber: 3
},

{
  name: "Andhra Masala Khichdi",
  category: "South Indian",
  servingSize: "100 g",
  calories: 145,
  carbs: 22,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Andhra Ragi Sangati",
  category: "Millets",
  servingSize: "100 g",
  calories: 120,
  carbs: 25,
  protein: 3,
  fat: 1,
  fiber: 3
},

{
  name: "Andhra Jonna Sangati",
  category: "Millets",
  servingSize: "100 g",
  calories: 125,
  carbs: 25,
  protein: 4,
  fat: 1,
  fiber: 3
},

{
  name: "Andhra Sajja Sangati",
  category: "Millets",
  servingSize: "100 g",
  calories: 130,
  carbs: 25,
  protein: 4,
  fat: 2,
  fiber: 3
},

{
  name: "Andhra Ragi Mudde",
  category: "Millets",
  servingSize: "100 g",
  calories: 120,
  carbs: 25,
  protein: 3,
  fat: 1,
  fiber: 3
},

{
  name: "Andhra Jonna Roti Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 30,
  protein: 4,
  fat: 2,
  fiber: 4
},

{
  name: "Andhra Sajja Roti Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 28,
  protein: 4,
  fat: 2,
  fiber: 4
},

{
  name: "Andhra Ragi Roti Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 27,
  protein: 4,
  fat: 2,
  fiber: 4
},

{
  name: "Andhra Jowar Upma Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Ragi Upma Special",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Millet Upma",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 24,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Millet Pongal",
  category: "Millets",
  servingSize: "100 g",
  calories: 150,
  carbs: 24,
  protein: 5,
  fat: 4,
  fiber: 3
},

{
  name: "Andhra Ragi Pongal",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 23,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Andhra Millet Dosa",
  category: "Millets",
  servingSize: "100 g",
  calories: 165,
  carbs: 27,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Andhra Millet Idli",
  category: "Millets",
  servingSize: "100 g",
  calories: 145,
  carbs: 25,
  protein: 5,
  fat: 2,
  fiber: 3
},

{
  name: "Andhra Ragi Idli",
  category: "Millets",
  servingSize: "100 g",
  calories: 140,
  carbs: 24,
  protein: 5,
  fat: 2,
  fiber: 4
},

{
  name: "Andhra Jowar Dosa",
  category: "Millets",
  servingSize: "100 g",
  calories: 160,
  carbs: 27,
  protein: 5,
  fat: 3,
  fiber: 4
},

{
  name: "Andhra Bajra Dosa",
  category: "Millets",
  servingSize: "100 g",
  calories: 165,
  carbs: 26,
  protein: 5,
  fat: 4,
  fiber: 4
},

{
  name: "Andhra Ragi Pesarattu",
  category: "Millets",
  servingSize: "100 g",
  calories: 165,
  carbs: 24,
  protein: 8,
  fat: 4,
  fiber: 5
},

{
  name: "Andhra Ragi Adai",
  category: "Millets",
  servingSize: "100 g",
  calories: 175,
  carbs: 25,
  protein: 7,
  fat: 5,
  fiber: 5
},

{
  name: "Andhra Ragi Pakoda",
  category: "Millets",
  servingSize: "100 g",
  calories: 260,
  carbs: 32,
  protein: 6,
  fat: 12,
  fiber: 4
},

{
  name: "Andhra Ragi Vada",
  category: "Millets",
  servingSize: "100 g",
  calories: 270,
  carbs: 30,
  protein: 7,
  fat: 13,
  fiber: 4
},

{
  name: "Andhra Ragi Murukku",
  category: "Millets",
  servingSize: "100 g",
  calories: 460,
  carbs: 58,
  protein: 8,
  fat: 21,
  fiber: 5
},

{
  name: "Andhra Ragi Ladoo",
  category: "Desserts",
  servingSize: "100 g",
  calories: 390,
  carbs: 55,
  protein: 7,
  fat: 16,
  fiber: 5
},

{
  name: "Andhra Ragi Halwa",
  category: "Desserts",
  servingSize: "100 g",
  calories: 285,
  carbs: 43,
  protein: 4,
  fat: 11,
  fiber: 3
},

{
  name: "Andhra Ragi Kesari",
  category: "Desserts",
  servingSize: "100 g",
  calories: 260,
  carbs: 43,
  protein: 4,
  fat: 8,
  fiber: 3
},

{
  name: "Andhra Jaggery Ragi Pudding",
  category: "Desserts",
  servingSize: "100 g",
  calories: 220,
  carbs: 38,
  protein: 4,
  fat: 6,
  fiber: 3
},

];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");
    const names = foods.map((food) =>
  food.name.trim().toLowerCase()
);
// ==========================================
// REMOVE DUPLICATE FOOD NAMES
// ==========================================

const uniqueFoods = Array.from(
  new Map(
    foods.map((food) => [
      food.name.trim().toLowerCase(),
      food,
    ])
  ).values()
);

console.log("Foods after duplicate removal:", uniqueFoods.length);

const duplicates = [
  ...new Set(
    names.filter(
      (name, index) => names.indexOf(name) !== index
    )
  ),
];

console.log("Total foods:", foods.length);
console.log("Duplicate foods:", duplicates.length);

if (duplicates.length > 0) {
  console.log("Duplicate names:");
  duplicates.forEach((name) => console.log(name));
}
    await Food.deleteMany({});

   await Food.insertMany(uniqueFoods);

    console.log(
  `${uniqueFoods.length} foods inserted successfully`
);
    await mongoose.connection.close();

    console.log("Database connection closed");
  } catch (error) {
    console.error("Seeding Error:", error);
    process.exit(1);
  }
};

seedDatabase();
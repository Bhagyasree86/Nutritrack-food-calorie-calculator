const API_URL = "http://localhost:5000/api/meals";

// =========================
// Add a Meal
// =========================

export const addMeal = async (meal) => {
const response = await fetch(API_URL, {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify(meal),
});

if (!response.ok) {
throw new Error("Failed to save meal");
}

return response.json();
};

// =========================
// Get All Meals
// =========================

export const getMeals = async () => {
const response = await fetch(API_URL);

if (!response.ok) {
throw new Error("Failed to fetch meals");
}

return response.json();
};

// =========================
// Delete One Meal
// =========================

export const deleteMeal = async (id) => {
const response = await fetch(`${API_URL}/${id}`, {
method: "DELETE",
});

if (!response.ok) {
throw new Error("Failed to delete meal");
}

return response.json();
};

// =========================
// Delete All Meals
// =========================

export const deleteAllMeals = async () => {
const response = await fetch(API_URL, {
method: "DELETE",
});

if (!response.ok) {
throw new Error("Failed to delete meals");
}

return response.json();
};

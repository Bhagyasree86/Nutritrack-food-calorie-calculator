import { useEffect, useState } from "react";
import "../App.css";
import { getFoods } from "../services/foodService";
import { addMeal } from "../services/mealService";

function Calculator() {
  const [foods, setFoods] = useState([]);
  const [selectedFood, setSelectedFood] = useState("");
  const [quantity, setQuantity] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [selectedFoodPreview, setSelectedFoodPreview] = useState(null);

  // =========================================
  // LOAD FOOD DATA
  // =========================================

  useEffect(() => {
    const loadFoods = async () => {
      try {
        const data = await getFoods();

        setFoods(data);

        // Check if a food was selected
        // from Food Database
        const storedFood = localStorage.getItem(
          "selectedFood"
        );

        if (storedFood) {
          const food = JSON.parse(storedFood);

          setSelectedFood(food._id);
          setSelectedFoodPreview(food);

          // Remove after reading
          localStorage.removeItem("selectedFood");
        }
      } catch (error) {
        console.error(error);
        setError("Unable to load food data.");
      } finally {
        setLoading(false);
      }
    };

    loadFoods();
  }, []);

  // =========================================
  // UPDATE FOOD PREVIEW
  // =========================================

  useEffect(() => {
    if (!selectedFood) {
      setSelectedFoodPreview(null);
      return;
    }

    const food = foods.find(
      (item) => item._id === selectedFood
    );

    if (food) {
      setSelectedFoodPreview(food);
    }
  }, [selectedFood, foods]);

  // =========================================
  // FOOD EMOJI
  // =========================================

  const getFoodEmoji = (category) => {
    const emojiMap = {
      "Grains & Cereals": "🌾",
      Millets: "🌾",
      "Indian Breads": "🫓",
      "South Indian": "🥘",
      Fruits: "🍎",
      Vegetables: "🥦",
      "Pulses & Legumes": "🫘",
      Dairy: "🥛",
      Eggs: "🥚",
      Meat: "🍗",
      Seafood: "🐟",
      "Nuts & Seeds": "🥜",
      "Fast Food": "🍔",
      "International Food": "🍝",
      Desserts: "🍰",
      Beverages: "🥤",
    };

    return emojiMap[category] || "🍽️";
  };

  // =========================================
  // CALCULATE NUTRITION
  // =========================================

  const calculateNutrition = () => {
    if (
      !selectedFood ||
      !quantity ||
      Number(quantity) <= 0
    ) {
      alert(
        "Please select a food and enter a valid quantity."
      );
      return;
    }

    const food = foods.find(
      (item) => item._id === selectedFood
    );

    if (!food) {
      alert("Food not found.");
      return;
    }

    const grams = Number(quantity);

    const nutrition = {
      foodId: food._id,
      name: food.name,
      quantity: grams,

      calories:
        (food.calories * grams) / 100,

      carbs:
        (food.carbs * grams) / 100,

      protein:
        (food.protein * grams) / 100,

      fat:
        (food.fat * grams) / 100,

      fiber:
        (food.fiber * grams) / 100,
    };

    setResult(nutrition);
  };

  // =========================================
  // QUICK QUANTITY
  // =========================================

  const setQuickQuantity = (value) => {
    setQuantity(value);
    setResult(null);
  };

  // =========================================
  // ADD TO DAILY SUMMARY
  // =========================================

  const addToDailySummary = async () => {
    if (!result) {
      alert(
        "Please calculate nutrition first."
      );
      return;
    }

    try {
      setSaving(true);

      const savedMeal = await addMeal(result);

      const existingMeals =
        JSON.parse(
          localStorage.getItem("dailyMeals")
        ) || [];

      const newMeal = {
        id: savedMeal._id,
        ...result,
      };

      const updatedMeals = [
        ...existingMeals,
        newMeal,
      ];

      localStorage.setItem(
        "dailyMeals",
        JSON.stringify(updatedMeals)
      );

      window.dispatchEvent(
        new Event("dailyMealsUpdated")
      );

      alert(
        `${result.name} saved successfully to MongoDB and added to Daily Summary.`
      );
    } catch (error) {
      console.error(error);

      alert(
        "Failed to save meal. Please make sure the backend server is running."
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <div className="calculator-page">

        <section className="calculator-header">

          <p className="small-title">
            NUTRITION CALCULATOR
          </p>

          <h1>
            Loading Food Data...
          </h1>

          <p>
            Please wait while food data is
            being loaded.
          </p>

        </section>

      </div>
    );
  }

  // =========================================
  // ERROR
  // =========================================

  if (error) {
    return (
      <div className="calculator-page">

        <section className="calculator-header">

          <p className="small-title">
            NUTRITION CALCULATOR
          </p>

          <h1>
            Unable to Load Food Data
          </h1>

          <p>
            {error}
          </p>

          <p>
            Make sure the backend server is
            running.
          </p>

        </section>

      </div>
    );
  }

  // =========================================
  // MAIN PAGE
  // =========================================

  return (
    <div className="calculator-page">

      {/* =====================================
          HEADER
      ====================================== */}

      <section className="calculator-header">

        <p className="small-title">
          NUTRITION CALCULATOR
        </p>

        <h1>
          Calculate Your Food Nutrition
        </h1>

        <p>
          Select a food item, enter the quantity
          you consumed, and calculate its
          nutritional value.
        </p>

      </section>


      {/* =====================================
          CALCULATOR
      ====================================== */}

      <section className="calculator-container">

        {/* ===================================
            FOOD DETAILS
        ==================================== */}

        <div className="calculator-card">

          <h2>
            Food Details
          </h2>


          {/* FOOD SELECT */}

          <div className="form-group">

            <label htmlFor="food">
              Select Food
            </label>

            <select
              id="food"
              value={selectedFood}
              onChange={(e) => {
                setSelectedFood(
                  e.target.value
                );

                setResult(null);
              }}
            >

              <option value="">
                -- Select Food --
              </option>

              {foods.map((food) => (
                <option
                  key={food._id}
                  value={food._id}
                >
                  {food.name}
                </option>
              ))}

            </select>

          </div>


          {/* SELECTED FOOD PREVIEW */}

          {selectedFoodPreview && (
            <div className="calculator-food-preview">

              <div className="calculator-food-emoji">

                {getFoodEmoji(
                  selectedFoodPreview.category
                )}

              </div>

              <div>

                <strong>
                  {selectedFoodPreview.name}
                </strong>

                <span>
                  {selectedFoodPreview.category}
                </span>

                <small>
                  {selectedFoodPreview.servingSize ||
                    "100 g"}
                </small>

              </div>

            </div>
          )}


          {/* QUANTITY */}

          <div className="form-group">

            <label htmlFor="quantity">
              Quantity (grams)
            </label>

            <input
              id="quantity"
              type="number"
              min="1"
              placeholder="Enter quantity in grams"
              value={quantity}
              onChange={(e) => {
                setQuantity(
                  e.target.value
                );

                setResult(null);
              }}
            />

          </div>


          {/* QUICK QUANTITY */}

          <div className="quick-quantity">

            <p>
              Quick Quantity
            </p>

            <div className="quantity-buttons">

              <button
                type="button"
                onClick={() =>
                  setQuickQuantity(50)
                }
              >
                50 g
              </button>

              <button
                type="button"
                onClick={() =>
                  setQuickQuantity(100)
                }
              >
                100 g
              </button>

              <button
                type="button"
                onClick={() =>
                  setQuickQuantity(150)
                }
              >
                150 g
              </button>

              <button
                type="button"
                onClick={() =>
                  setQuickQuantity(200)
                }
              >
                200 g
              </button>

              <button
                type="button"
                onClick={() =>
                  setQuickQuantity(250)
                }
              >
                250 g
              </button>

            </div>

          </div>


          {/* CALCULATE BUTTON */}

          <button
            className="calculate-button"
            onClick={calculateNutrition}
          >
            Calculate Nutrition
          </button>

        </div>


        {/* ===================================
            RESULT
        ==================================== */}

        <div className="result-card">

          <h2>
            Nutrition Result
          </h2>


          {!result ? (

            <div className="empty-result">

              <div className="empty-icon">
                🥗
              </div>

              <p>
                Select a food and enter the
                quantity to see the nutrition
                details.
              </p>

            </div>

          ) : (

            <div>

              {/* SELECTED FOOD */}

              <div className="selected-food">

                <span>
                  Selected Food
                </span>

                <strong>
                  {result.name}
                </strong>

                <small>
                  {result.quantity} grams
                </small>

              </div>


              {/* NUTRITION VALUES */}

              <div className="nutrition-results">

                <div className="result-item">

                  <span>
                    Calories
                  </span>

                  <strong>
                    {result.calories.toFixed(1)}
                    {" "}kcal
                  </strong>

                </div>


                <div className="result-item">

                  <span>
                    Carbohydrates
                  </span>

                  <strong>
                    {result.carbs.toFixed(1)}
                    {" "}g
                  </strong>

                </div>


                <div className="result-item">

                  <span>
                    Protein
                  </span>

                  <strong>
                    {result.protein.toFixed(1)}
                    {" "}g
                  </strong>

                </div>


                <div className="result-item">

                  <span>
                    Fat
                  </span>

                  <strong>
                    {result.fat.toFixed(1)}
                    {" "}g
                  </strong>

                </div>


                <div className="result-item">

                  <span>
                    Fiber
                  </span>

                  <strong>
                    {result.fiber.toFixed(1)}
                    {" "}g
                  </strong>

                </div>

              </div>


              {/* ADD TO DAILY SUMMARY */}

              <button
                className="calculate-button"
                onClick={addToDailySummary}
                disabled={saving}
                style={{
                  marginTop: "20px",
                }}
              >

                {saving
                  ? "Saving Meal..."
                  : "Add to Daily Summary"}

              </button>

            </div>

          )}

        </div>

      </section>


      {/* =====================================
          FORMULA
      ====================================== */}

      <section className="formula-section">

        <h2>
          How the Calculation Works
        </h2>

        <p>
          Nutrition values are stored per
          100 grams of food. The system
          calculates the nutritional value
          according to the quantity entered
          by the user.
        </p>

        <div className="formula-box">

          <strong>
            Nutrition = (Value per 100g ×
            Quantity) ÷ 100
          </strong>

        </div>

      </section>

    </div>
  );
}

export default Calculator;
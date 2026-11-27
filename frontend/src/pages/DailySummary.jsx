import { useEffect, useState } from "react";
import "../App.css";
import {
  getMeals,
  deleteMeal,
  deleteAllMeals,
} from "../services/mealService";

function DailySummary() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  /* ================================
     LOAD TODAY'S MEALS
  ================================= */

  const loadMeals = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMeals();

      setMeals(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load meals:", err);

      /*
        MongoDB is the primary source.

        localStorage is used only if
        the backend is unavailable.
      */
      try {
        const savedMeals =
          JSON.parse(
            localStorage.getItem("dailyMeals")
          ) || [];

        setMeals(Array.isArray(savedMeals) ? savedMeals : []);
      } catch (storageError) {
        console.error(
          "Local storage error:",
          storageError
        );

        setMeals([]);
      }

      setError(
        "Unable to connect to the server. Showing saved local data."
      );
    } finally {
      setLoading(false);
    }
  };


  /* ================================
     LOAD WHEN PAGE OPENS
  ================================= */

  useEffect(() => {
    loadMeals();
  }, []);


  /* ================================
     CALCULATE TOTALS
  ================================= */

  const totals = meals.reduce(
    (total, meal) => {
      total.calories += Number(meal.calories) || 0;
      total.carbs += Number(meal.carbs) || 0;
      total.protein += Number(meal.protein) || 0;
      total.fat += Number(meal.fat) || 0;
      total.fiber += Number(meal.fiber) || 0;

      return total;
    },
    {
      calories: 0,
      carbs: 0,
      protein: 0,
      fat: 0,
      fiber: 0,
    }
  );


  /* ================================
     REFERENCE DAILY TARGETS
  ================================= */

  const targets = {
    calories: 2000,
    protein: 50,
    carbs: 250,
    fat: 65,
    fiber: 30,
  };


  /* ================================
     PROGRESS CALCULATION
  ================================= */

  const getProgress = (value, target) => {
    if (!target || target <= 0) {
      return 0;
    }

    return Math.min(
      (value / target) * 100,
      100
    );
  };


  /* ================================
     DELETE ONE MEAL
  ================================= */

  const handleDeleteMeal = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this meal?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteMeal(id);

      setMeals((currentMeals) =>
        currentMeals.filter(
          (meal) => meal._id !== id
        )
      );

      /*
        Also update localStorage if it exists.
      */
      try {
        const savedMeals =
          JSON.parse(
            localStorage.getItem("dailyMeals")
          ) || [];

        const updatedMeals = savedMeals.filter(
          (meal) =>
            meal._id !== id &&
            meal.id !== id
        );

        localStorage.setItem(
          "dailyMeals",
          JSON.stringify(updatedMeals)
        );
      } catch (storageError) {
        console.error(
          "Local storage update error:",
          storageError
        );
      }
    } catch (err) {
      console.error(
        "Delete meal error:",
        err
      );

      alert(
        "Failed to delete the meal. Please try again."
      );
    }
  };


  /* ================================
     DELETE ALL TODAY'S MEALS
  ================================= */

  const handleDeleteAll = async () => {
    if (meals.length === 0) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete all today's meals?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeleting(true);

      await deleteAllMeals();

      setMeals([]);

      localStorage.removeItem("dailyMeals");
    } catch (err) {
      console.error(
        "Delete all meals error:",
        err
      );

      alert(
        "Failed to delete meals. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  };


  /* ================================
     FORMAT DATE
  ================================= */

  const formatMealTime = (date) => {
    if (!date) {
      return "";
    }

    const mealDate = new Date(date);

    if (Number.isNaN(mealDate.getTime())) {
      return "";
    }

    return mealDate.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };


  /* ================================
     EMPTY / LOADING STATE
  ================================= */

  if (loading) {
    return (
      <div className="page-container">
        <div className="empty-summary">
          <div className="empty-summary-icon">
            🍽️
          </div>

          <h2>Loading Daily Summary...</h2>

          <p>
            Fetching your meals and nutrition
            information.
          </p>
        </div>
      </div>
    );
  }


  /* ================================
     MAIN PAGE
  ================================= */

  return (
    <div className="page-container">

      {/* ================================
          HEADER
      ================================= */}

      <div className="page-header">

        <div>
          <h1>Daily Summary</h1>

          <p>
            Track your nutrition intake and
            understand your daily progress.
          </p>
        </div>

      </div>


      {/* ================================
          BACKEND ERROR
      ================================= */}

      {error && (
        <div className="summary-warning">
          ⚠️ {error}
        </div>
      )}


      {/* ================================
          MAIN CALORIE CARD
      ================================= */}

      <div className="summary-main-card">

        <div className="summary-calorie-circle">

          <div className="summary-calorie-number">
            {Math.round(totals.calories)}
          </div>

          <div className="summary-calorie-label">
            kcal
          </div>

        </div>


        <div className="summary-calorie-info">

          <h2>
            Today's Calories
          </h2>

          <p>
            Total calories consumed from
            your tracked meals.
          </p>

          <div className="summary-target-text">
            Daily reference target:{" "}
            <strong>
              {targets.calories} kcal
            </strong>
          </div>

          <div className="summary-progress">
            <div
              className="summary-progress-fill"
              style={{
                width: `${getProgress(
                  totals.calories,
                  targets.calories
                )}%`,
              }}
            />
          </div>

        </div>

      </div>


      {/* ================================
          NUTRITION CARDS
      ================================= */}

      <div className="summary-cards">

        {/* Calories */}

        <div className="summary-card">

          <div className="summary-card-icon">
            🔥
          </div>

          <div>
            <h3>
              {Math.round(totals.calories)}
            </h3>

            <p>Calories</p>

            <span>
              Target {targets.calories} kcal
            </span>
          </div>

        </div>


        {/* Protein */}

        <div className="summary-card">

          <div className="summary-card-icon">
            💪
          </div>

          <div>
            <h3>
              {totals.protein.toFixed(1)} g
            </h3>

            <p>Protein</p>

            <span>
              Target {targets.protein} g
            </span>
          </div>

        </div>


        {/* Carbs */}

        <div className="summary-card">

          <div className="summary-card-icon">
            🌾
          </div>

          <div>
            <h3>
              {totals.carbs.toFixed(1)} g
            </h3>

            <p>Carbohydrates</p>

            <span>
              Target {targets.carbs} g
            </span>
          </div>

        </div>


        {/* Fat */}

        <div className="summary-card">

          <div className="summary-card-icon">
            🥑
          </div>

          <div>
            <h3>
              {totals.fat.toFixed(1)} g
            </h3>

            <p>Fat</p>

            <span>
              Target {targets.fat} g
            </span>
          </div>

        </div>


        {/* Fiber */}

        <div className="summary-card">

          <div className="summary-card-icon">
            🥦
          </div>

          <div>
            <h3>
              {totals.fiber.toFixed(1)} g
            </h3>

            <p>Fiber</p>

            <span>
              Target {targets.fiber} g
            </span>
          </div>

        </div>

      </div>


      {/* ================================
          MEALS SECTION
      ================================= */}

      <div className="summary-meals-section">

        <div className="summary-section-heading">

          <div>
            <h2>
              Today's Meals
            </h2>

            <p>
              {meals.length === 0
                ? "No meals tracked today."
                : `${meals.length} meal${
                    meals.length === 1
                      ? ""
                      : "s"
                  } tracked today.`}
            </p>
          </div>


          {meals.length > 0 && (
            <button
              className="delete-all-button"
              onClick={handleDeleteAll}
              disabled={deleting}
            >
              {deleting
                ? "Deleting..."
                : "Delete All"}
            </button>
          )}

        </div>


        {/* ================================
            EMPTY STATE
        ================================= */}

        {meals.length === 0 ? (
          <div className="empty-summary">

            <div className="empty-summary-icon">
              🍽️
            </div>

            <h3>
              No Meals Added Today
            </h3>

            <p>
              Add foods from the Calculator
              to start tracking your daily
              nutrition.
            </p>

          </div>
        ) : (

          /* ================================
             MEAL LIST
          ================================= */

          <div className="meal-list">

            {meals.map((meal, index) => (

              <div
                className="meal-card"
                key={meal._id || meal.id || index}
              >

                <div className="meal-card-left">

                  <div className="meal-number">
                    {index + 1}
                  </div>


                  <div className="meal-info">

                    <h3>
                      {meal.name}
                    </h3>

                    <p>
                      Quantity:{" "}
                      {meal.quantity} g
                    </p>

                    {meal.date && (
                      <small>
                        Added at{" "}
                        {formatMealTime(
                          meal.date
                        )}
                      </small>
                    )}

                  </div>

                </div>


                <div className="meal-nutrition">

                  <div>
                    <strong>
                      {Math.round(
                        Number(meal.calories) || 0
                      )}
                    </strong>
                    <span> kcal</span>
                  </div>

                  <div>
                    P:{" "}
                    {(
                      Number(meal.protein) || 0
                    ).toFixed(1)}
                    g
                  </div>

                  <div>
                    C:{" "}
                    {(
                      Number(meal.carbs) || 0
                    ).toFixed(1)}
                    g
                  </div>

                  <div>
                    F:{" "}
                    {(
                      Number(meal.fat) || 0
                    ).toFixed(1)}
                    g
                  </div>

                </div>


                <button
                  className="delete-meal-button"
                  onClick={() =>
                    handleDeleteMeal(
                      meal._id || meal.id
                    )
                  }
                  title="Delete meal"
                >
                  🗑️
                </button>

              </div>

            ))}

          </div>

        )}

      </div>


      {/* ================================
          NUTRITION BREAKDOWN
      ================================= */}

      <div className="nutrition-breakdown">

        <div className="summary-section-heading">

          <div>
            <h2>
              Nutrition Breakdown
            </h2>

            <p>
              Your progress toward general
              daily reference targets.
            </p>
          </div>

        </div>


        <div className="breakdown-bars">

          {/* Calories */}

          <div className="breakdown-item">

            <div className="breakdown-label">

              <span>
                🔥 Calories
              </span>

              <strong>
                {Math.round(
                  totals.calories
                )}{" "}
                / {targets.calories} kcal
              </strong>

            </div>

            <div className="breakdown-track">

              <div
                className="breakdown-fill"
                style={{
                  width: `${getProgress(
                    totals.calories,
                    targets.calories
                  )}%`,
                }}
              />

            </div>

          </div>


          {/* Protein */}

          <div className="breakdown-item">

            <div className="breakdown-label">

              <span>
                💪 Protein
              </span>

              <strong>
                {totals.protein.toFixed(1)}{" "}
                / {targets.protein} g
              </strong>

            </div>

            <div className="breakdown-track">

              <div
                className="breakdown-fill"
                style={{
                  width: `${getProgress(
                    totals.protein,
                    targets.protein
                  )}%`,
                }}
              />

            </div>

          </div>


          {/* Carbohydrates */}

          <div className="breakdown-item">

            <div className="breakdown-label">

              <span>
                🌾 Carbohydrates
              </span>

              <strong>
                {totals.carbs.toFixed(1)}{" "}
                / {targets.carbs} g
              </strong>

            </div>

            <div className="breakdown-track">

              <div
                className="breakdown-fill"
                style={{
                  width: `${getProgress(
                    totals.carbs,
                    targets.carbs
                  )}%`,
                }}
              />

            </div>

          </div>


          {/* Fat */}

          <div className="breakdown-item">

            <div className="breakdown-label">

              <span>
                🥑 Fat
              </span>

              <strong>
                {totals.fat.toFixed(1)}{" "}
                / {targets.fat} g
              </strong>

            </div>

            <div className="breakdown-track">

              <div
                className="breakdown-fill"
                style={{
                  width: `${getProgress(
                    totals.fat,
                    targets.fat
                  )}%`,
                }}
              />

            </div>

          </div>


          {/* Fiber */}

          <div className="breakdown-item">

            <div className="breakdown-label">

              <span>
                🥦 Fiber
              </span>

              <strong>
                {totals.fiber.toFixed(1)}{" "}
                / {targets.fiber} g
              </strong>

            </div>

            <div className="breakdown-track">

              <div
                className="breakdown-fill"
                style={{
                  width: `${getProgress(
                    totals.fiber,
                    targets.fiber
                  )}%`,
                }}
              />

            </div>

          </div>

        </div>

      </div>


      {/* ================================
          INFORMATION NOTE
      ================================= */}

      <div className="summary-info-note">

        <div className="summary-info-icon">
          💡
        </div>

        <div>
          <h3>
            Nutrition Tracking Tip
          </h3>

          <p>
            Track all your meals throughout
            the day for a more accurate picture
            of your total nutrition intake.
            Your actual nutritional needs may
            differ based on your age, body
            composition, activity level, and
            individual goals.
          </p>
        </div>

      </div>

    </div>
  );
}

export default DailySummary;
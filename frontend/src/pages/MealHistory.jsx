import {
  useEffect,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import "../App.css";


const API_URL =
  "http://localhost:5000/api/meals";


function MealHistory() {

  const [meals, setMeals] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [deletingId, setDeletingId] =
    useState("");


  /* ================================
     LOAD MEAL HISTORY
  ================================= */

  const loadMealHistory = async () => {

    try {

      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/history`
      );

      if (!response.ok) {
        throw new Error(
          "Failed to fetch meal history"
        );
      }

      const data =
        await response.json();

      setMeals(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (err) {

      console.error(
        "Meal History Error:",
        err
      );

      setError(
        "Unable to load meal history. Please make sure the backend is running."
      );

    } finally {

      setLoading(false);

    }

  };


  /* ================================
     LOAD ON PAGE OPEN
  ================================= */

  useEffect(() => {

    loadMealHistory();

  }, []);


  /* ================================
     DELETE ONE MEAL
  ================================= */

  const handleDeleteMeal = async (
    id
  ) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this meal?"
      );

    if (!confirmDelete) {
      return;
    }


    try {

      setDeletingId(id);

      const response =
        await fetch(
          `${API_URL}/${id}`,
          {
            method: "DELETE",
          }
        );


      if (!response.ok) {

        throw new Error(
          "Failed to delete meal"
        );

      }


      setMeals(
        (previousMeals) =>
          previousMeals.filter(
            (meal) =>
              meal._id !== id
          )
      );

    } catch (err) {

      console.error(
        "Delete Meal Error:",
        err
      );

      alert(
        "Unable to delete this meal."
      );

    } finally {

      setDeletingId("");

    }

  };


  /* ================================
     GROUP MEALS BY DATE
  ================================= */

  const groupedMeals =
    meals.reduce(
      (groups, meal) => {

        if (!meal.date) {
          return groups;
        }


        const date =
          new Date(meal.date);


        if (
          Number.isNaN(
            date.getTime()
          )
        ) {
          return groups;
        }


        const dateKey =
          date.toLocaleDateString(
            "en-IN"
          );


        if (!groups[dateKey]) {

          groups[dateKey] = [];

        }


        groups[dateKey].push(
          meal
        );


        return groups;

      },
      {}
    );


  /* ================================
     FORMAT DATE
  ================================= */

  const formatDate = (
    dateString
  ) => {

    const date =
      new Date(dateString);


    if (
      Number.isNaN(
        date.getTime()
      )
    ) {

      return "Unknown Date";

    }


    return date.toLocaleDateString(
      "en-IN",
      {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );

  };


  /* ================================
     FORMAT TIME
  ================================= */

  const formatTime = (
    dateString
  ) => {

    const date =
      new Date(dateString);


    if (
      Number.isNaN(
        date.getTime()
      )
    ) {

      return "";

    }


    return date.toLocaleTimeString(
      [],
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );

  };


  /* ================================
     CALCULATE DAILY TOTALS
  ================================= */

  const calculateDayTotals =
    (dayMeals) => {

      return dayMeals.reduce(
        (total, meal) => {

          total.calories +=
            Number(
              meal.calories
            ) || 0;


          total.protein +=
            Number(
              meal.protein
            ) || 0;


          total.carbs +=
            Number(
              meal.carbs
            ) || 0;


          total.fat +=
            Number(
              meal.fat
            ) || 0;


          total.fiber +=
            Number(
              meal.fiber
            ) || 0;


          return total;

        },
        {
          calories: 0,
          protein: 0,
          carbs: 0,
          fat: 0,
          fiber: 0,
        }
      );

    };


  /* ================================
     LOADING SCREEN
  ================================= */

  if (loading) {

    return (

      <div className="page-container">

        <div className="empty-summary">

          <div className="empty-summary-icon">
            📚
          </div>


          <h2>
            Loading Meal History...
          </h2>


          <p>
            Fetching your previous meals.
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


      {/* =========================
          PAGE HEADER
      ========================= */}

      <div className="page-header">

        <div>

          <h1>
            Meal History
          </h1>


          <p>
            View your previously tracked
            meals and nutrition intake.
          </p>

        </div>


        <div className="history-header-actions">

          <Link
            to="/daily-summary"
            className="history-back-button"
          >
            ← Daily Summary
          </Link>


          <button
            className="history-refresh-button"
            onClick={
              loadMealHistory
            }
          >
            🔄 Refresh History
          </button>

        </div>

      </div>


      {/* =========================
          ERROR MESSAGE
      ========================= */}

      {error && (

        <div className="summary-warning">

          ⚠️ {error}

        </div>

      )}


      {/* =========================
          EMPTY STATE
      ========================= */}

      {!error &&
        meals.length === 0 && (

          <div className="empty-summary">

            <div className="empty-summary-icon">
              📚
            </div>


            <h2>
              No Meal History Yet
            </h2>


            <p>
              Your saved meals will appear
              here after you start tracking
              your food.
            </p>

            <br />

            <Link
              to="/calculator"
              className="primary-button"
            >
              Start Tracking Food
            </Link>

          </div>

        )}


      {/* =========================
          HISTORY BY DATE
      ========================= */}

      {Object.entries(
        groupedMeals
      ).map(
        ([date, dayMeals]) => {

          const totals =
            calculateDayTotals(
              dayMeals
            );


          return (

            <div
              className="history-day"
              key={date}
            >


              {/* =====================
                  DATE HEADER
              ===================== */}

              <div className="history-date-header">

                <div>

                  <span className="history-date-icon">
                    📅
                  </span>


                  <div>

                    <h2>
                      {formatDate(
                        dayMeals[0].date
                      )}
                    </h2>


                    <p>
                      {dayMeals.length} meal
                      {dayMeals.length === 1
                        ? ""
                        : "s"} tracked
                    </p>

                  </div>

                </div>

              </div>


              {/* =====================
                  DAILY TOTALS
              ===================== */}

              <div className="history-summary">


                {/* CALORIES */}

                <div className="history-summary-item">

                  <span>
                    🔥
                  </span>


                  <div>

                    <strong>
                      {Math.round(
                        totals.calories
                      )}
                    </strong>


                    <small>
                      Calories
                    </small>

                  </div>

                </div>


                {/* PROTEIN */}

                <div className="history-summary-item">

                  <span>
                    💪
                  </span>


                  <div>

                    <strong>
                      {totals.protein.toFixed(
                        1
                      )}{" "}
                      g
                    </strong>


                    <small>
                      Protein
                    </small>

                  </div>

                </div>


                {/* CARBS */}

                <div className="history-summary-item">

                  <span>
                    🌾
                  </span>


                  <div>

                    <strong>
                      {totals.carbs.toFixed(
                        1
                      )}{" "}
                      g
                    </strong>


                    <small>
                      Carbs
                    </small>

                  </div>

                </div>


                {/* FAT */}

                <div className="history-summary-item">

                  <span>
                    🥑
                  </span>


                  <div>

                    <strong>
                      {totals.fat.toFixed(
                        1
                      )}{" "}
                      g
                    </strong>


                    <small>
                      Fat
                    </small>

                  </div>

                </div>


                {/* FIBER */}

                <div className="history-summary-item">

                  <span>
                    🥦
                  </span>


                  <div>

                    <strong>
                      {totals.fiber.toFixed(
                        1
                      )}{" "}
                      g
                    </strong>


                    <small>
                      Fiber
                    </small>

                  </div>

                </div>

              </div>


              {/* =====================
                  MEAL LIST
              ===================== */}

              <div className="history-meals">

                {dayMeals.map(
                  (meal, index) => (

                    <div
                      className="history-meal-card"
                      key={
                        meal._id ||
                        index
                      }
                    >


                      {/* NUMBER */}

                      <div className="history-meal-number">

                        {index + 1}

                      </div>


                      {/* FOOD INFORMATION */}

                      <div className="history-meal-info">

                        <h3>
                          {meal.name}
                        </h3>


                        <p>
                          Quantity:{" "}
                          {meal.quantity} g
                        </p>


                        <small>
                          🕐{" "}
                          {formatTime(
                            meal.date
                          )}
                        </small>

                      </div>


                      {/* NUTRITION */}

                      <div className="history-meal-nutrition">


                        <strong>
                          {Math.round(
                            Number(
                              meal.calories
                            ) || 0
                          )}{" "}
                          kcal
                        </strong>


                        <span>
                          P:{" "}
                          {(
                            Number(
                              meal.protein
                            ) || 0
                          ).toFixed(1)}
                          g
                        </span>


                        <span>
                          C:{" "}
                          {(
                            Number(
                              meal.carbs
                            ) || 0
                          ).toFixed(1)}
                          g
                        </span>


                        <span>
                          F:{" "}
                          {(
                            Number(
                              meal.fat
                            ) || 0
                          ).toFixed(1)}
                          g
                        </span>


                        {/* DELETE BUTTON */}

                        <button
                          className="history-delete-button"
                          onClick={() =>
                            handleDeleteMeal(
                              meal._id
                            )
                          }
                          disabled={
                            deletingId ===
                            meal._id
                          }
                          title="Delete meal"
                        >

                          {deletingId ===
                          meal._id
                            ? "..."
                            : "🗑️"}

                        </button>

                      </div>

                    </div>

                  )
                )}

              </div>

            </div>

          );

        }
      )}


      {/* =========================
          INFORMATION NOTE
      ========================= */}

      {meals.length > 0 && (

        <div className="summary-info-note">

          <div className="summary-info-icon">
            💡
          </div>


          <div>

            <h3>
              Keep Tracking
            </h3>


            <p>
              Reviewing your previous meals
              can help you understand your
              eating patterns and make better
              nutrition decisions.
            </p>

          </div>

        </div>

      )}

    </div>

  );

}


export default MealHistory;
import { useEffect, useState } from "react";
import "../App.css";
import { getMeals } from "../services/mealService";

function NutritionAnalysis() {
  const [meals, setMeals] = useState([]);
  const [profileResult, setProfileResult] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================================
  // LOAD DATA
  // =========================================

  useEffect(() => {
    const loadData = async () => {
      try {
        const mealData = await getMeals();

        setMeals(mealData);

        const savedResult =
          JSON.parse(
            localStorage.getItem("fitnessResult")
          ) || null;

        setProfileResult(savedResult);
      } catch (error) {
        console.error(error);

        const storedMeals =
          JSON.parse(
            localStorage.getItem("dailyMeals")
          ) || [];

        setMeals(storedMeals);

        const savedResult =
          JSON.parse(
            localStorage.getItem("fitnessResult")
          ) || null;

        setProfileResult(savedResult);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // =========================================
  // CALCULATE ACTUAL INTAKE
  // =========================================

  const totals = meals.reduce(
    (total, meal) => {
      total.calories += Number(
        meal.calories || 0
      );

      total.carbs += Number(
        meal.carbs || 0
      );

      total.protein += Number(
        meal.protein || 0
      );

      total.fat += Number(
        meal.fat || 0
      );

      total.fiber += Number(
        meal.fiber || 0
      );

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

  // =========================================
  // GET STATUS
  // =========================================

  const getStatus = (actual, target) => {
    if (!target) {
      return "No Target";
    }

    const percentage =
      (actual / target) * 100;

    if (percentage < 80) {
      return "Below Target";
    }

    if (percentage <= 120) {
      return "On Track";
    }

    return "Above Target";
  };

  // =========================================
  // GET STATUS CLASS
  // =========================================

  const getStatusClass = (
    actual,
    target
  ) => {
    if (!target) {
      return "status-neutral";
    }

    const percentage =
      (actual / target) * 100;

    if (percentage < 80) {
      return "status-low";
    }

    if (percentage <= 120) {
      return "status-good";
    }

    return "status-high";
  };

  // =========================================
  // TARGET DATA
  // =========================================

  const nutritionData = profileResult
    ? [
        {
          name: "Calories",
          actual: totals.calories,
          target:
            profileResult.calorieTarget,
          unit: "kcal",
          icon: "🔥",
        },
        {
          name: "Protein",
          actual: totals.protein,
          target:
            profileResult.proteinTarget,
          unit: "g",
          icon: "💪",
        },
        {
          name: "Carbohydrates",
          actual: totals.carbs,
          target:
            profileResult.carbsTarget,
          unit: "g",
          icon: "🌾",
        },
        {
          name: "Fat",
          actual: totals.fat,
          target:
            profileResult.fatTarget,
          unit: "g",
          icon: "🥑",
        },
        {
          name: "Fiber",
          actual: totals.fiber,
          target:
            profileResult.fiberTarget,
          unit: "g",
          icon: "🌿",
        },
      ]
    : [];

  // =========================================
  // RECOMMENDATIONS
  // =========================================

  const getRecommendation = (
    actual,
    target,
    name
  ) => {
    if (!target) {
      return `Set your Fitness Profile to get personalized ${name.toLowerCase()} recommendations.`;
    }

    const percentage =
      (actual / target) * 100;

    if (percentage < 70) {
      return `Your ${name.toLowerCase()} intake is significantly below your target. Consider adding suitable nutritious foods.`;
    }

    if (percentage < 80) {
      return `Your ${name.toLowerCase()} intake is below your target. Consider increasing it gradually.`;
    }

    if (percentage <= 120) {
      return `Your ${name.toLowerCase()} intake is within a reasonable range. Keep it up!`;
    }

    return `Your ${name.toLowerCase()} intake is above your estimated target. Consider balancing your meals.`;
  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <div className="nutrition-analysis-page">

        <section className="analysis-header">

          <div className="analysis-icon">
            📊
          </div>

          <p className="small-title">
            NUTRITION ANALYSIS
          </p>

          <h1>
            Analyzing Your Nutrition...
          </h1>

          <p>
            Please wait while we analyze your
            nutrition data.
          </p>

        </section>

      </div>
    );
  }

  // =========================================
  // NO FITNESS PROFILE
  // =========================================

  if (!profileResult) {
    return (
      <div className="nutrition-analysis-page">

        <section className="analysis-header">

          <div className="analysis-icon">
            📊
          </div>

          <p className="small-title">
            NUTRITION ANALYSIS
          </p>

          <h1>
            Personalized Analysis
          </h1>

          <p>
            Create your Fitness Profile first
            to receive personalized nutrition
            analysis.
          </p>

        </section>

        <section className="analysis-empty">

          <div className="analysis-empty-icon">
            👤
          </div>

          <h2>
            Fitness Profile Required
          </h2>

          <p>
            Enter your age, gender, height,
            weight and activity level in the
            Fitness Profile to calculate your
            personalized nutrition targets.
          </p>

        </section>

      </div>
    );
  }

  // =========================================
  // MAIN PAGE
  // =========================================

  return (
    <div className="nutrition-analysis-page">

      {/* =====================================
          HEADER
      ====================================== */}

      <section className="analysis-header">

        <div className="analysis-icon">
          📊
        </div>

        <p className="small-title">
          NUTRITION ANALYSIS
        </p>

        <h1>
          Understand Your Nutrition
        </h1>

        <p>
          Compare your actual food intake
          with your personalized daily
          nutrition targets.
        </p>

      </section>


      {/* =====================================
          OVERALL SUMMARY
      ====================================== */}

      <section className="analysis-summary">

        <div className="analysis-summary-card">

          <span>
            Daily Calorie Target
          </span>

          <strong>
            {profileResult.calorieTarget}
          </strong>

          <small>
            kcal/day
          </small>

        </div>


        <div className="analysis-summary-card">

          <span>
            Calories Consumed
          </span>

          <strong>
            {totals.calories.toFixed(0)}
          </strong>

          <small>
            kcal
          </small>

        </div>


        <div className="analysis-summary-card">

          <span>
            Meals Tracked
          </span>

          <strong>
            {meals.length}
          </strong>

          <small>
            meals
          </small>

        </div>

      </section>


      {/* =====================================
          NUTRITION COMPARISON
      ====================================== */}

      <section className="analysis-card">

        <div className="analysis-card-heading">

          <div>

            <p className="small-title">
              DAILY COMPARISON
            </p>

            <h2>
              Actual Intake vs Target
            </h2>

          </div>

        </div>


        <div className="analysis-nutrition-list">

          {nutritionData.map((item) => {

            const percentage =
              item.target
                ? Math.min(
                    (item.actual /
                      item.target) *
                      100,
                    100
                  )
                : 0;

            const status =
              getStatus(
                item.actual,
                item.target
              );

            const statusClass =
              getStatusClass(
                item.actual,
                item.target
              );

            return (
              <div
                className="analysis-nutrition-item"
                key={item.name}
              >

                <div className="analysis-item-top">

                  <div className="analysis-item-name">

                    <span className="analysis-item-icon">
                      {item.icon}
                    </span>

                    <div>

                      <strong>
                        {item.name}
                      </strong>

                      <small>
                        {item.actual.toFixed(1)}
                        {" "}
                        {item.unit}
                        {" "}
                        /{" "}
                        {item.target}
                        {" "}
                        {item.unit}
                      </small>

                    </div>

                  </div>


                  <span
                    className={`nutrition-status ${statusClass}`}
                  >
                    {status}
                  </span>

                </div>


                <div className="analysis-progress">

                  <div
                    className="analysis-progress-fill"
                    style={{
                      width: `${percentage}%`,
                    }}
                  />

                </div>


                <p className="analysis-recommendation">
                  {getRecommendation(
                    item.actual,
                    item.target,
                    item.name
                  )}
                </p>

              </div>
            );
          })}

        </div>

      </section>


      {/* =====================================
          PERSONALIZED INSIGHTS
      ====================================== */}

      <section className="nutrition-tips">

        <div className="analysis-card-heading">

          <div>

            <p className="small-title">
              PERSONALIZED INSIGHTS
            </p>

            <h2>
              Recommendations
            </h2>

          </div>

        </div>


        <div className="tips-grid">

          <div className="analysis-tip-card">

            <div className="tip-icon">
              🔥
            </div>

            <h3>
              Calories
            </h3>

            <p>
              {getRecommendation(
                totals.calories,
                profileResult.calorieTarget,
                "Calories"
              )}
            </p>

          </div>


          <div className="analysis-tip-card">

            <div className="tip-icon">
              💪
            </div>

            <h3>
              Protein
            </h3>

            <p>
              {getRecommendation(
                totals.protein,
                profileResult.proteinTarget,
                "Protein"
              )}
            </p>

          </div>


          <div className="analysis-tip-card">

            <div className="tip-icon">
              🌿
            </div>

            <h3>
              Fiber
            </h3>

            <p>
              {getRecommendation(
                totals.fiber,
                profileResult.fiberTarget,
                "Fiber"
              )}
            </p>

          </div>

        </div>

      </section>


      {/* =====================================
          BMI INFORMATION
      ====================================== */}

      <section className="profile-analysis-card">

        <div className="profile-analysis-icon">
          ⚖️
        </div>

        <div>

          <p className="small-title">
            FITNESS PROFILE
          </p>

          <h2>
            BMI: {profileResult.bmi}
          </h2>

          <p>
            Your current BMI category is{" "}
            <strong>
              {profileResult.bmiStatus}
            </strong>
            . Your personalized nutrition
            targets are calculated using your
            profile and activity level.
          </p>

        </div>

      </section>

    </div>
  );
}

export default NutritionAnalysis;
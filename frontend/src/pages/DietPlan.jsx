import { useEffect, useState } from "react";
import "../App.css";
import { getMeals } from "../services/mealService";

function DietPlan() {
  const [profile, setProfile] = useState(null);
  const [targets, setTargets] = useState(null);
  const [meals, setMeals] = useState([]);

  const [totals, setTotals] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
  });

  useEffect(() => {
    loadPlanData();
  }, []);

  const loadPlanData = async () => {
    try {
      const savedProfile =
        JSON.parse(
          localStorage.getItem("fitnessProfile")
        ) || null;

      const savedResult =
        JSON.parse(
          localStorage.getItem("fitnessResult")
        ) || null;

      setProfile(savedProfile);
      setTargets(savedResult);

      let mealData = [];

      try {
        mealData = await getMeals();
      } catch (error) {
        mealData =
          JSON.parse(
            localStorage.getItem("dailyMeals")
          ) || [];
      }

      setMeals(mealData);

      const calculatedTotals = mealData.reduce(
        (sum, meal) => ({
          calories:
            sum.calories + Number(meal.calories || 0),

          protein:
            sum.protein + Number(meal.protein || 0),

          carbs:
            sum.carbs + Number(meal.carbs || 0),

          fat:
            sum.fat + Number(meal.fat || 0),

          fiber:
            sum.fiber + Number(meal.fiber || 0),
        }),
        {
          calories: 0,
          protein: 0,
          carbs: 0,
          fat: 0,
          fiber: 0,
        }
      );

      setTotals(calculatedTotals);
    } catch (error) {
      console.error(
        "Failed to load diet plan:",
        error
      );
    }
  };

  const getPercentage = (actual, target) => {
    if (!target || target <= 0) {
      return 0;
    }

    return Math.min(
      Math.round((actual / target) * 100),
      100
    );
  };

  const getCalorieMessage = () => {
    if (!targets) {
      return "Create your fitness profile to receive a personalized calorie plan.";
    }

    const target = Number(targets.calorieTarget || 0);
    const actual = Number(totals.calories || 0);

    if (actual === 0) {
      return `Your daily calorie target is approximately ${target} kcal.`;
    }

    if (actual < target * 0.8) {
      return "Your current calorie intake is below your personalized target.";
    }

    if (actual > target * 1.2) {
      return "Your current calorie intake is above your personalized target.";
    }

    return "Your calorie intake is currently close to your personalized target.";
  };

  const getGoalText = () => {
    if (!profile) {
      return "Personalized Nutrition";
    }

    const activity = profile.activity;

    if (activity === "sedentary") {
      return "Balanced & Light Nutrition";
    }

    if (activity === "light") {
      return "Balanced Active Nutrition";
    }

    if (activity === "moderate") {
      return "Balanced Fitness Nutrition";
    }

    if (activity === "active") {
      return "High Activity Nutrition";
    }

    return "Very Active Nutrition";
  };

  if (!targets) {
    return (
      <div className="diet-plan-page">

        <div className="diet-plan-header">

          <div className="diet-icon">
            🥗
          </div>

          <p className="small-title">
            PERSONALIZED WELLNESS
          </p>

          <h1>
            Diet & Exercise Plan
          </h1>

          <p>
            Create your fitness profile first to
            receive a personalized nutrition and
            exercise plan.
          </p>

        </div>

        <div className="diet-plan-empty">

          <div className="diet-plan-empty-icon">
            🏃
          </div>

          <h2>
            Your Personalized Plan Starts Here
          </h2>

          <p>
            Enter your age, gender, height,
            weight and activity level in the
            Fitness Profile page.
          </p>

          <a
            href="/fitness-profile"
            className="primary-button"
          >
            Create Fitness Profile
          </a>

        </div>

      </div>
    );
  }

  return (
    <div className="diet-plan-page">

      {/* =========================
          HEADER
      ========================= */}

      <div className="diet-plan-header">

        <div className="diet-icon">
          🥗
        </div>

        <p className="small-title">
          PERSONALIZED WELLNESS
        </p>

        <h1>
          Diet & Exercise Plan
        </h1>

        <p>
          Your recommendations are based on
          your fitness profile and personalized
          nutrition targets.
        </p>

      </div>

      {/* =========================
          PROFILE OVERVIEW
      ========================= */}

      <section className="profile-info">

        <div>
          <span>
            Age
          </span>

          <strong>
            {profile?.age || "--"}
          </strong>
        </div>

        <div>
          <span>
            Gender
          </span>

          <strong>
            {profile?.gender || "--"}
          </strong>
        </div>

        <div>
          <span>
            Height
          </span>

          <strong>
            {profile?.height
              ? `${profile.height} cm`
              : "--"}
          </strong>
        </div>

        <div>
          <span>
            Weight
          </span>

          <strong>
            {profile?.weight
              ? `${profile.weight} kg`
              : "--"}
          </strong>
        </div>

        <div>
          <span>
            Activity
          </span>

          <strong>
            {profile?.activity || "--"}
          </strong>
        </div>

      </section>

      {/* =========================
          PERSONALIZED OVERVIEW
      ========================= */}

      <section className="nutrition-overview">

        <div className="section-heading">

          <p>
            YOUR DAILY PLAN
          </p>

          <h2>
            {getGoalText()}
          </h2>

          <span className="section-description">
            {getCalorieMessage()}
          </span>

        </div>

        <div className="diet-nutrition-grid">

          <div className="diet-nutrition-card">

            <span className="diet-card-icon">
              🔥
            </span>

            <div>
              <small>
                Calories
              </small>

              <strong>
                {Math.round(
                  targets.calorieTarget || 0
                )} kcal
              </strong>
            </div>

          </div>

          <div className="diet-nutrition-card">

            <span className="diet-card-icon">
              💪
            </span>

            <div>
              <small>
                Protein
              </small>

              <strong>
                {Math.round(
                  targets.proteinTarget || 0
                )} g
              </strong>
            </div>

          </div>

          <div className="diet-nutrition-card">

            <span className="diet-card-icon">
              🌾
            </span>

            <div>
              <small>
                Carbohydrates
              </small>

              <strong>
                {Math.round(
                  targets.carbsTarget || 0
                )} g
              </strong>
            </div>

          </div>

          <div className="diet-nutrition-card">

            <span className="diet-card-icon">
              🥑
            </span>

            <div>
              <small>
                Fat
              </small>

              <strong>
                {Math.round(
                  targets.fatTarget || 0
                )} g
              </strong>
            </div>

          </div>

          <div className="diet-nutrition-card">

            <span className="diet-card-icon">
              🌿
            </span>

            <div>
              <small>
                Fiber
              </small>

              <strong>
                {Math.round(
                  targets.fiberTarget || 0
                )} g
              </strong>
            </div>

          </div>

        </div>

      </section>

      {/* =========================
          TODAY'S PROGRESS
      ========================= */}

      <section className="diet-recommendations">

        <div className="section-heading">

          <p>
            TODAY'S PROGRESS
          </p>

          <h2>
            Nutrition Progress
          </h2>

          <span className="section-description">
            See how your current intake compares
            with your personalized targets.
          </span>

        </div>

        <div className="recommendation-grid">

          <div className="recommendation-card">

            <div className="recommendation-icon">
              🔥
            </div>

            <h3>
              Calories
            </h3>

            <p>
              {Math.round(totals.calories)} /{" "}
              {Math.round(
                targets.calorieTarget || 0
              )} kcal
            </p>

            <div className="diet-progress">

              <div
                className="diet-progress-fill"
                style={{
                  width: `${getPercentage(
                    totals.calories,
                    targets.calorieTarget
                  )}%`,
                }}
              />

            </div>

          </div>

          <div className="recommendation-card">

            <div className="recommendation-icon">
              💪
            </div>

            <h3>
              Protein
            </h3>

            <p>
              {Math.round(totals.protein)} /{" "}
              {Math.round(
                targets.proteinTarget || 0
              )} g
            </p>

            <div className="diet-progress">

              <div
                className="diet-progress-fill"
                style={{
                  width: `${getPercentage(
                    totals.protein,
                    targets.proteinTarget
                  )}%`,
                }}
              />

            </div>

          </div>

          <div className="recommendation-card">

            <div className="recommendation-icon">
              🌾
            </div>

            <h3>
              Carbohydrates
            </h3>

            <p>
              {Math.round(totals.carbs)} /{" "}
              {Math.round(
                targets.carbsTarget || 0
              )} g
            </p>

            <div className="diet-progress">

              <div
                className="diet-progress-fill"
                style={{
                  width: `${getPercentage(
                    totals.carbs,
                    targets.carbsTarget
                  )}%`,
                }}
              />

            </div>

          </div>

          <div className="recommendation-card">

            <div className="recommendation-icon">
              🥑
            </div>

            <h3>
              Fat
            </h3>

            <p>
              {Math.round(totals.fat)} /{" "}
              {Math.round(
                targets.fatTarget || 0
              )} g
            </p>

            <div className="diet-progress">

              <div
                className="diet-progress-fill"
                style={{
                  width: `${getPercentage(
                    totals.fat,
                    targets.fatTarget
                  )}%`,
                }}
              />

            </div>

          </div>

        </div>

      </section>

      {/* =========================
          DIET RECOMMENDATIONS
      ========================= */}

      <section className="sample-meal-plan">

        <div className="section-heading">

          <p>
            FOOD RECOMMENDATIONS
          </p>

          <h2>
            Suggested Daily Meals
          </h2>

          <span className="section-description">
            Choose balanced foods that help you
            move toward your personalized targets.
          </span>

        </div>

        <div className="meal-plan-grid">

          <div className="meal-plan-card">

            <div className="meal-plan-icon">
              🌅
            </div>

            <div>

              <span>
                BREAKFAST
              </span>

              <h3>
                Protein-Rich Breakfast
              </h3>

              <p>
                Oats, eggs, idli, dosa,
                fruits, milk or curd.
              </p>

            </div>

          </div>

          <div className="meal-plan-card">

            <div className="meal-plan-icon">
              ☀️
            </div>

            <div>

              <span>
                LUNCH
              </span>

              <h3>
                Balanced Main Meal
              </h3>

              <p>
                Rice or roti with dal,
                vegetables, curd and a
                protein-rich food.
              </p>

            </div>

          </div>

          <div className="meal-plan-card">

            <div className="meal-plan-icon">
              🍎
            </div>

            <div>

              <span>
                SNACK
              </span>

              <h3>
                Healthy Snack
              </h3>

              <p>
                Fruits, nuts, seeds,
                sprouts or yogurt.
              </p>

            </div>

          </div>

          <div className="meal-plan-card">

            <div className="meal-plan-icon">
              🌙
            </div>

            <div>

              <span>
                DINNER
              </span>

              <h3>
                Light Balanced Dinner
              </h3>

              <p>
                Roti, vegetables, dal,
                soup, paneer or another
                lean protein source.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* =========================
          EXERCISE PLAN
      ========================= */}

      <section className="exercise-section">

        <div className="section-heading">

          <p>
            DAILY ACTIVITY
          </p>

          <h2>
            Exercise Recommendations
          </h2>

          <span className="section-description">
            Choose activities according to your
            fitness level and personal comfort.
          </span>

        </div>

        <div className="exercise-grid">

          <div className="exercise-card">

            <div className="exercise-icon">
              🚶
            </div>

            <h3>
              Walking
            </h3>

            <p>
              20–40 minutes of comfortable
              walking can be a simple way to
              stay active.
            </p>

          </div>

          <div className="exercise-card">

            <div className="exercise-icon">
              🏃
            </div>

            <h3>
              Cardio
            </h3>

            <p>
              Consider jogging, cycling,
              swimming or another cardio
              activity you enjoy.
            </p>

          </div>

          <div className="exercise-card">

            <div className="exercise-icon">
              🏋️
            </div>

            <h3>
              Strength Training
            </h3>

            <p>
              Include basic strength exercises
              to support muscle health and
              overall fitness.
            </p>

          </div>

          <div className="exercise-card">

            <div className="exercise-icon">
              🧘
            </div>

            <h3>
              Flexibility
            </h3>

            <p>
              Stretching and mobility exercises
              can help support flexibility and
              recovery.
            </p>

          </div>

        </div>

      </section>

      {/* =========================
          PERSONALIZED TIPS
      ========================= */}

      <section className="diet-tips">

        <div className="section-heading">

          <p>
            HEALTHY HABITS
          </p>

          <h2>
            Tips for Your Daily Routine
          </h2>

        </div>

        <div className="tips-list">

          <div>
            <span>
              💧
            </span>

            <p>
              Drink enough water throughout
              the day.
            </p>
          </div>

          <div>
            <span>
              🥦
            </span>

            <p>
              Include vegetables and fruits
              regularly in your meals.
            </p>
          </div>

          <div>
            <span>
              🥚
            </span>

            <p>
              Include a good protein source
              in your main meals.
            </p>
          </div>

          <div>
            <span>
              🌾
            </span>

            <p>
              Prefer whole grains and
              fiber-rich foods when possible.
            </p>
          </div>

          <div>
            <span>
              😴
            </span>

            <p>
              Maintain a consistent sleep
              routine to support recovery.
            </p>
          </div>

          <div>
            <span>
              📊
            </span>

            <p>
              Continue tracking your meals
              in NutriTrack to understand
              your nutrition.
            </p>
          </div>

        </div>

      </section>

      {/* =========================
          CURRENT MEALS
      ========================= */}

      <section className="current-meals-section">

        <div className="section-heading">

          <p>
            TRACKED MEALS
          </p>

          <h2>
            Today's Recorded Foods
          </h2>

        </div>

        {meals.length === 0 ? (

          <div className="no-meals-plan">

            <span>
              🍽️
            </span>

            <p>
              No meals have been recorded yet.
            </p>

            <a
              href="/calculator"
              className="feature-link"
            >
              Add Your First Meal →
            </a>

          </div>

        ) : (

          <div className="current-meals-list">

            {meals.slice(-5).reverse().map(
              (meal, index) => (

                <div
                  className="current-meal-item"
                  key={
                    meal._id ||
                    `${meal.name}-${index}`
                  }
                >

                  <div>

                    <strong>
                      {meal.name}
                    </strong>

                    <span>
                      {meal.quantity} g
                    </span>

                  </div>

                  <div>

                    <strong>
                      {Math.round(
                        meal.calories
                      )} kcal
                    </strong>

                    <span>
                      Protein:{" "}
                      {Math.round(
                        meal.protein
                      )} g
                    </span>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </section>

      {/* =========================
          NOTE
      ========================= */}

      <div className="diet-plan-note">

        <strong>
          Important:
        </strong>

        <span>
          The nutrition targets and suggestions
          provided by NutriTrack are estimates
          intended for general wellness and
          educational purposes. They are not a
          substitute for professional medical or
          dietary advice.
        </span>

      </div>

    </div>
  );
}

export default DietPlan;
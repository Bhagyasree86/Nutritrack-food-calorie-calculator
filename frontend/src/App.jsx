import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import "./App.css";

import Calculator from "./pages/Calculator";
import FoodDatabase from "./pages/FoodDatabase";
import DailySummary from "./pages/DailySummary";
import MealHistory from "./pages/MealHistory";
import FitnessProfile from "./pages/FitnessProfile";
import NutritionAnalysis from "./pages/NutritionAnalysis";
import DietPlan from "./pages/DietPlan";


/* =====================================================
   HOME PAGE
===================================================== */

function Home() {
  return (
    <div className="app">

      {/* =================================================
          NAVBAR
      ================================================= */}

      <nav className="navbar">

        <div className="logo">
          NutriTrack
        </div>


        <div className="nav-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/calculator">
            Calculator
          </Link>

          <Link to="/food-database">
            Food Database
          </Link>

          <Link to="/daily-summary">
            Daily Summary
          </Link>

          <Link to="/meal-history">
            Meal History
          </Link>

          <Link to="/fitness-profile">
            Fitness Profile
          </Link>

          <Link to="/nutrition-analysis">
            Nutrition Analysis
          </Link>

          <Link to="/diet-plan">
            Diet & Exercise
          </Link>

        </div>

      </nav>


      {/* =================================================
          HERO SECTION
      ================================================= */}

      <section className="hero">

        <div className="hero-content">

          <p className="small-title">
            FOOD & NUTRITION
          </p>


          <h1>
            Track Your Food.
            <br />
            Understand Your Nutrition.
          </h1>


          <p className="hero-text">
            Calculate calories, carbohydrates,
            proteins, fats and fiber from your
            daily meals with ease.
          </p>


          <Link
            to="/calculator"
            className="primary-button"
          >
            Start Calculating
          </Link>

        </div>


        {/* HERO NUTRITION CARD */}

        <div className="hero-card">

          <div className="nutrition-circle">

            <span>
              Daily
            </span>

            <strong>
              Nutrition
            </strong>

          </div>


          <div className="nutrition-mini-cards">

            <div>

              <strong>
                Calories
              </strong>

              <span>
                2000 kcal
              </span>

            </div>


            <div>

              <strong>
                Protein
              </strong>

              <span>
                50 g
              </span>

            </div>


            <div>

              <strong>
                Carbs
              </strong>

              <span>
                250 g
              </span>

            </div>


            <div>

              <strong>
                Fat
              </strong>

              <span>
                65 g
              </span>

            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          FEATURES SECTION
      ================================================= */}

      <section className="features">

        <div className="section-heading">

          <p>
            OUR FEATURES
          </p>


          <h2>
            Everything You Need to Monitor
            Your Nutrition
          </h2>

        </div>


        <div className="feature-grid">


          {/* =================================================
              FOOD DATABASE
          ================================================= */}

          <div className="feature-card">

            <div className="feature-icon">
              🍎
            </div>


            <h3>
              Food Database
            </h3>


            <p>
              Explore a large nutrition database
              containing Indian, South Indian
              and international foods.
            </p>


            <Link
              to="/food-database"
              className="feature-link"
            >
              Explore Foods →
            </Link>

          </div>


          {/* =================================================
              CALCULATOR
          ================================================= */}

          <div className="feature-card">

            <div className="feature-icon">
              🧮
            </div>


            <h3>
              Calorie Calculator
            </h3>


            <p>
              Enter food quantity and calculate
              calories, protein, carbohydrates,
              fat and fiber.
            </p>


            <Link
              to="/calculator"
              className="feature-link"
            >
              Calculate Now →
            </Link>

          </div>


          {/* =================================================
              DAILY SUMMARY
          ================================================= */}

          <div className="feature-card">

            <div className="feature-icon">
              📊
            </div>


            <h3>
              Daily Summary
            </h3>


            <p>
              Monitor your daily calorie and
              nutrition intake from all tracked
              meals.
            </p>


            <Link
              to="/daily-summary"
              className="feature-link"
            >
              View Summary →
            </Link>

          </div>


          {/* =================================================
              MEAL HISTORY
          ================================================= */}

          <div className="feature-card">

            <div className="feature-icon">
              📚
            </div>


            <h3>
              Meal History
            </h3>


            <p>
              Review your previously saved meals
              and compare your nutrition intake
              day by day.
            </p>


            <Link
              to="/meal-history"
              className="feature-link"
            >
              View History →
            </Link>

          </div>


          {/* =================================================
              FITNESS PROFILE
          ================================================= */}

          <div className="feature-card">

            <div className="feature-icon">
              👤
            </div>


            <h3>
              Fitness Profile
            </h3>


            <p>
              Calculate BMI, BMR and personalized
              calorie and nutrition targets.
            </p>


            <Link
              to="/fitness-profile"
              className="feature-link"
            >
              Create Profile →
            </Link>

          </div>


          {/* =================================================
              NUTRITION ANALYSIS
          ================================================= */}

          <div className="feature-card">

            <div className="feature-icon">
              📈
            </div>


            <h3>
              Nutrition Analysis
            </h3>


            <p>
              Compare your actual nutrition
              intake with your personalized
              daily targets.
            </p>


            <Link
              to="/nutrition-analysis"
              className="feature-link"
            >
              Analyze Nutrition →
            </Link>

          </div>


          {/* =================================================
              DIET & EXERCISE
          ================================================= */}

          <div className="feature-card">

            <div className="feature-icon">
              🥗
            </div>


            <h3>
              Diet & Exercise
            </h3>


            <p>
              Get personalized food suggestions,
              exercise recommendations and
              healthy lifestyle tips.
            </p>


            <Link
              to="/diet-plan"
              className="feature-link"
            >
              View My Plan →
            </Link>

          </div>

        </div>

      </section>


      {/* =================================================
          FOOTER
      ================================================= */}

      <footer>

        <h3>
          NutriTrack
        </h3>


        <p>
          Food Calorie Calculator and Daily
          Nutrition Monitoring System
        </p>


        <p>
          © 2026 NutriTrack. All rights reserved.
        </p>

      </footer>

    </div>
  );
}


/* =====================================================
   APPLICATION ROUTES
===================================================== */

function App() {
  return (

    <BrowserRouter>

      <Routes>


        {/* =================================================
            HOME
        ================================================= */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* =================================================
            CALCULATOR
        ================================================= */}

        <Route
          path="/calculator"
          element={<Calculator />}
        />


        {/* =================================================
            FOOD DATABASE
        ================================================= */}

        <Route
          path="/food-database"
          element={<FoodDatabase />}
        />


        {/* =================================================
            DAILY SUMMARY
        ================================================= */}

        <Route
          path="/daily-summary"
          element={<DailySummary />}
        />


        {/* =================================================
            MEAL HISTORY
        ================================================= */}

        <Route
          path="/meal-history"
          element={<MealHistory />}
        />


        {/* =================================================
            FITNESS PROFILE
        ================================================= */}

        <Route
          path="/fitness-profile"
          element={<FitnessProfile />}
        />


        {/* =================================================
            NUTRITION ANALYSIS
        ================================================= */}

        <Route
          path="/nutrition-analysis"
          element={<NutritionAnalysis />}
        />


        {/* =================================================
            DIET & EXERCISE
        ================================================= */}

        <Route
          path="/diet-plan"
          element={<DietPlan />}
        />

      </Routes>

    </BrowserRouter>

  );
}


export default App;
import { useEffect, useState } from "react";
import "../App.css";

function FitnessProfile() {
  const [profile, setProfile] = useState({
    age: "",
    gender: "",
    height: "",
    weight: "",
    activity: "moderate",
  });

  const [result, setResult] = useState(null);

  useEffect(() => {
    const savedProfile =
      JSON.parse(
        localStorage.getItem("fitnessProfile")
      ) || null;

    const savedResult =
      JSON.parse(
        localStorage.getItem("fitnessResult")
      ) || null;

    if (savedProfile) {
      setProfile(savedProfile);
    }

    if (savedResult) {
      setResult(savedResult);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const calculateFitness = () => {
    const age = Number(profile.age);
    const height = Number(profile.height);
    const weight = Number(profile.weight);

    if (
      !age ||
      !height ||
      !weight ||
      !profile.gender
    ) {
      alert(
        "Please enter age, gender, height and weight."
      );
      return;
    }

    if (
      age < 10 ||
      age > 100 ||
      height < 100 ||
      height > 250 ||
      weight < 20 ||
      weight > 300
    ) {
      alert(
        "Please enter valid age, height and weight values."
      );
      return;
    }

    let bmr;

    // Mifflin-St Jeor equation
    if (profile.gender === "male") {
      bmr =
        10 * weight +
        6.25 * height -
        5 * age +
        5;
    } else {
      bmr =
        10 * weight +
        6.25 * height -
        5 * age -
        161;
    }

    const activityFactors = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9,
    };

    const activityFactor =
      activityFactors[profile.activity];

    const tdee =
      bmr * activityFactor;

    const calorieTarget =
      Math.round(tdee);

    const proteinTarget =
      Math.round(weight * 1.2);

    const fatTarget =
      Math.round(
        (calorieTarget * 0.25) / 9
      );

    const carbsTarget =
      Math.round(
        (calorieTarget * 0.5) / 4
      );

    const fiberTarget =
      Math.round(
        (calorieTarget / 1000) * 14
      );

    const bmi =
      weight /
      Math.pow(height / 100, 2);

    let bmiStatus;

    if (bmi < 18.5) {
      bmiStatus = "Underweight";
    } else if (bmi < 25) {
      bmiStatus = "Healthy Weight";
    } else if (bmi < 30) {
      bmiStatus = "Overweight";
    } else {
      bmiStatus = "Obesity";
    }

    const fitnessResult = {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      calorieTarget,
      proteinTarget,
      carbsTarget,
      fatTarget,
      fiberTarget,
      bmi: Number(bmi.toFixed(1)),
      bmiStatus,
    };

    setResult(fitnessResult);

    localStorage.setItem(
      "fitnessProfile",
      JSON.stringify(profile)
    );

    localStorage.setItem(
      "fitnessResult",
      JSON.stringify(fitnessResult)
    );

    alert(
      "Fitness profile calculated successfully!"
    );
  };

  const clearProfile = () => {
    localStorage.removeItem(
      "fitnessProfile"
    );

    localStorage.removeItem(
      "fitnessResult"
    );

    setProfile({
      age: "",
      gender: "",
      height: "",
      weight: "",
      activity: "moderate",
    });

    setResult(null);
  };

  return (
    <div className="fitness-profile-page">

      {/* =====================================
          HEADER
      ====================================== */}

      <section className="fitness-profile-header">

        <div className="profile-icon">
          👤
        </div>

        <p className="small-title">
          FITNESS PROFILE
        </p>

        <h1>
          Understand Your Daily Requirements
        </h1>

        <p>
          Enter your basic information to
          calculate your estimated calorie
          and nutrition requirements.
        </p>

      </section>


      {/* =====================================
          PROFILE FORM
      ====================================== */}

      <section className="fitness-profile-card">

        <h2>
          Your Information
        </h2>

        <p className="profile-description">
          This information is used to estimate
          your daily energy and nutrition needs.
        </p>


        <div className="profile-form-grid">

          {/* AGE */}

          <div className="form-group">

            <label htmlFor="age">
              Age
            </label>

            <input
              id="age"
              name="age"
              type="number"
              min="10"
              max="100"
              placeholder="Enter your age"
              value={profile.age}
              onChange={handleChange}
            />

          </div>


          {/* GENDER */}

          <div className="form-group">

            <label htmlFor="gender">
              Gender
            </label>

            <select
              id="gender"
              name="gender"
              value={profile.gender}
              onChange={handleChange}
            >

              <option value="">
                Select Gender
              </option>

              <option value="male">
                Male
              </option>

              <option value="female">
                Female
              </option>

            </select>

          </div>


          {/* HEIGHT */}

          <div className="form-group">

            <label htmlFor="height">
              Height (cm)
            </label>

            <input
              id="height"
              name="height"
              type="number"
              min="100"
              max="250"
              placeholder="Example: 165"
              value={profile.height}
              onChange={handleChange}
            />

          </div>


          {/* WEIGHT */}

          <div className="form-group">

            <label htmlFor="weight">
              Weight (kg)
            </label>

            <input
              id="weight"
              name="weight"
              type="number"
              min="20"
              max="300"
              placeholder="Example: 60"
              value={profile.weight}
              onChange={handleChange}
            />

          </div>


          {/* ACTIVITY */}

          <div className="form-group full-width">

            <label htmlFor="activity">
              Activity Level
            </label>

            <select
              id="activity"
              name="activity"
              value={profile.activity}
              onChange={handleChange}
            >

              <option value="sedentary">
                Sedentary — Little or no exercise
              </option>

              <option value="light">
                Lightly Active — Exercise 1–3 days/week
              </option>

              <option value="moderate">
                Moderately Active — Exercise 3–5 days/week
              </option>

              <option value="active">
                Very Active — Exercise 6–7 days/week
              </option>

              <option value="veryActive">
                Extra Active — Very hard exercise
              </option>

            </select>

          </div>

        </div>


        {/* BUTTONS */}

        <div className="profile-buttons">

          <button
            className="profile-save-button"
            onClick={calculateFitness}
          >
            Calculate My Requirements
          </button>

          <button
            className="profile-clear-button"
            onClick={clearProfile}
          >
            Clear
          </button>

        </div>

      </section>


      {/* =====================================
          RESULTS
      ====================================== */}

      {result && (

        <section className="fitness-results">

          <div className="fitness-results-heading">

            <p className="small-title">
              YOUR RESULTS
            </p>

            <h2>
              Your Personalized Nutrition Targets
            </h2>

            <p>
              These values are estimated from
              your profile and activity level.
            </p>

          </div>


          {/* BMR / TDEE */}

          <div className="fitness-primary-grid">

            <div className="fitness-primary-card">

              <span>
                BMR
              </span>

              <strong>
                {result.bmr}
              </strong>

              <small>
                kcal/day
              </small>

              <p>
                Calories your body needs at rest.
              </p>

            </div>


            <div className="fitness-primary-card">

              <span>
                TDEE
              </span>

              <strong>
                {result.tdee}
              </strong>

              <small>
                kcal/day
              </small>

              <p>
                Estimated daily energy expenditure.
              </p>

            </div>


            <div className="fitness-primary-card highlight">

              <span>
                Daily Calorie Target
              </span>

              <strong>
                {result.calorieTarget}
              </strong>

              <small>
                kcal/day
              </small>

              <p>
                Recommended daily energy intake.
              </p>

            </div>

          </div>


          {/* BMI */}

          <div className="bmi-card">

            <div className="bmi-icon">
              ⚖️
            </div>

            <div>

              <span>
                Body Mass Index
              </span>

              <strong>
                {result.bmi}
              </strong>

              <p>
                {result.bmiStatus}
              </p>

            </div>

          </div>


          {/* NUTRITION TARGETS */}

          <div className="target-grid">

            <div className="target-card">

              <div>
                💪
              </div>

              <span>
                Protein
              </span>

              <strong>
                {result.proteinTarget} g
              </strong>

              <small>
                Daily target
              </small>

            </div>


            <div className="target-card">

              <div>
                🌾
              </div>

              <span>
                Carbohydrates
              </span>

              <strong>
                {result.carbsTarget} g
              </strong>

              <small>
                Daily target
              </small>

            </div>


            <div className="target-card">

              <div>
                🥑
              </div>

              <span>
                Fat
              </span>

              <strong>
                {result.fatTarget} g
              </strong>

              <small>
                Daily target
              </small>

            </div>


            <div className="target-card">

              <div>
                🌿
              </div>

              <span>
                Fiber
              </span>

              <strong>
                {result.fiberTarget} g
              </strong>

              <small>
                Daily target
              </small>

            </div>

          </div>


          <div className="fitness-note">

            <strong>
              Note:
            </strong>

            <span>
              These calculations are estimates
              intended for general nutrition
              tracking and are not medical advice.
            </span>

          </div>

        </section>

      )}

    </div>
  );
}

export default FitnessProfile;
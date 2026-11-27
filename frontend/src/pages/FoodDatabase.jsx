import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { getFoods } from "../services/foodService";

const categoryEmojis = {
  "Grains & Cereals": "🍚",
  Millets: "🌾",
  "Indian Breads": "🫓",
  "South Indian": "🥞",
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

function FoodDatabase() {
  const navigate = useNavigate();

  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getFoods();

      setFoods(data);
      setFilteredFoods(data);
    } catch (error) {
      console.error(error);
      setError(
        "Unable to load food database."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = [...foods];

    if (selectedCategory !== "All") {
      result = result.filter(
        (food) =>
          food.category === selectedCategory
      );
    }

    if (searchTerm.trim() !== "") {
      result = result.filter((food) =>
        food.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    setFilteredFoods(result);
  }, [searchTerm, selectedCategory, foods]);

  const categories = [
    "All",
    ...new Set(
      foods.map((food) => food.category)
    ),
  ];

  const selectFood = (food) => {
    localStorage.setItem(
      "selectedFood",
      JSON.stringify(food)
    );

    navigate("/calculator");
  };

  if (loading) {
    return (
      <div className="food-database-page">
        <section className="food-database-header">
          <h1>
            🍎 Food Database
          </h1>

          <p>
            Loading our nutrition database...
          </p>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="food-database-page">
        <section className="no-foods">
          <h2>
            Unable to Load Food Database
          </h2>

          <p>
            {error}
          </p>

          <button
            className="calculate-button"
            onClick={loadFoods}
          >
            Try Again
          </button>
        </section>
      </div>
    );
  }

  return (
    <div className="food-database-page">

      <section className="food-database-header">

        <div className="database-title-icon">
          🍎
        </div>

        <h1>
          Food Database
        </h1>

        <p>
          Explore foods and their nutritional
          information. 🥗
        </p>

      </section>


      <section className="food-search-section">

        <div className="food-search-box">

          <span>
            🔍
          </span>

          <input
            type="text"
            placeholder="Search for a food..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />

        </div>


        <div className="category-buttons">

          {categories.map((category) => (

            <button
              key={category}
              className={
                selectedCategory === category
                  ? "category-button active"
                  : "category-button"
              }
              onClick={() =>
                setSelectedCategory(category)
              }
            >
              {category !== "All" &&
                categoryEmojis[category]}

              {category}
            </button>

          ))}

        </div>

      </section>


      <section className="food-results-info">

        <p>
          Showing{" "}
          <strong>
            {filteredFoods.length}
          </strong>{" "}
          food items
        </p>

      </section>


      {filteredFoods.length > 0 ? (

        <section className="food-card-grid">

          {filteredFoods.map((food) => (

            <div
              className="database-food-card"
              key={food._id}
            >

              <div className="food-card-image">

                <span>
                  {categoryEmojis[
                    food.category
                  ] || "🍽️"}
                </span>

              </div>


              <div className="food-card-content">

                <div className="food-card-category">
                  {food.category}
                </div>

                <h3>
                  {food.name}
                </h3>

                <p className="serving-size">
                  Per {food.servingSize || "100 g"}
                </p>


                <div className="nutrition-grid">

                  <div>
                    <strong>
                      {food.calories}
                    </strong>

                    <small>
                      kcal
                    </small>
                  </div>


                  <div>
                    <strong>
                      {food.carbs}
                    </strong>

                    <small>
                      Carbs
                    </small>
                  </div>


                  <div>
                    <strong>
                      {food.protein}
                    </strong>

                    <small>
                      Protein
                    </small>
                  </div>


                  <div>
                    <strong>
                      {food.fat}
                    </strong>

                    <small>
                      Fat
                    </small>
                  </div>


                  <div>
                    <strong>
                      {food.fiber}
                    </strong>

                    <small>
                      Fiber
                    </small>
                  </div>


                  <div>
                    <strong>
                      {food.sugar || 0}
                    </strong>

                    <small>
                      Sugar
                    </small>
                  </div>

                </div>


                <button
                  className="food-select-button"
                  onClick={() =>
                    selectFood(food)
                  }
                >
                  Calculate This Food →
                </button>

              </div>

            </div>

          ))}

        </section>

      ) : (

        <section className="no-foods">

          <div>
            🔍
          </div>

          <h2>
            No Foods Found
          </h2>

          <p>
            Try another food name or category.
          </p>

        </section>

      )}

    </div>
  );
}

export default FoodDatabase;
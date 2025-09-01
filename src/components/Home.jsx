import React, { useState } from "react";
import "./Home.css";

function Home() {
  const [query, setQuery] = useState("");       // search input
  const [recipes, setRecipes] = useState([]);   // fetched results
  const [selectedRecipe, setSelectedRecipe] = useState(null); // for popup

  // Fetch recipes from API
  const searchRecipes = async () => {
    if (!query) return;
    try {
      const res = await fetch(
        `www.themealdb.com/api/json/v1/1/lookup.php?i=52772/AIzaSyDjZ0HCPbd8cnULOmdYdrb3tUI0WPY382I`
      );
      const data = await res.json();
      setRecipes(data.meals || []); // handle "no results"
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="home-container">
      {/* Search bar */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search for a recipe..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchRecipes}>Search</button>
      </div>

      {/* Recipe cards */}
      <div className="recipe-list">
        {recipes.map((meal) => (
          <div className="recipe-card" key={meal.idMeal}>
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
            <button onClick={() => setSelectedRecipe(meal)}>
              See Recipe
            </button>
          </div>
        ))}
      </div>

      {/* Popup / Scrollable Recipe */}
      {selectedRecipe && (
        <div className="recipe-popup">
          <div className="popup-content">
            <h2>{selectedRecipe.strMeal}</h2>
            <p><strong>Category:</strong> {selectedRecipe.strCategory}</p>
            <p><strong>Area:</strong> {selectedRecipe.strArea}</p>
            <div className="instructions">
              {selectedRecipe.strInstructions}
            </div>
            <button onClick={() => setSelectedRecipe(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;

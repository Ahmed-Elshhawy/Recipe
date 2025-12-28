import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [meals, setMeals] = useState([]);
  const [category, setCategory] = useState("All");
  const [activeMeal, setActiveMeal] = useState(null);  
  const navigate = useNavigate();

  const categories = [
    "All",
    "Beef",
    "Breakfast",
    "Chicken",
    "Dessert",
    "Goat",
    "Lamb",
    "Miscellaneous",
    "Pasta",
    "Pork",
    "Seafood",
    "Side",
    "Starter",
    "Vegan",
    "Vegetarian",
  ];

  useEffect(() => {
    const url =
      category === "All"
        ? "https://www.themealdb.com/api/json/v1/1/search.php?s="
        : `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setMeals(data.meals || []))
      .catch(console.error);
  }, [category]);

  const handleViewRecipe = (id) => {
    navigate(`/mealdetails/${id}`);
  };

  return (
    <div className="sm:ml-64 mx-5 min-h-screen">
      <div className="container mx-auto">
        <h1
          style={{ fontFamily: "Pacifico, cursive" }}
          className=" text-4xl font-bold mb-5 
               bg-linear-to-r from-[#F29724] via-[#ca1023c4] to-[#C90519] 
               bg-clip-text text-transparent
               py-2 sm:pt-0"
        >
          Learn, Cook, Eat Your Food
        </h1>

        {/* Categories */}
        <ul className="hidden sm:flex flex-wrap gap-6 mb-6 ">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full border border-gray-400 shadow text-gray-500 transition-all cursor-pointer ${
                category === cat ? "bg-black text-white" : "hover:bg-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </ul>

        {/* Mobile Categories */}
        <div className="sm:hidden mb-4">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-2 border rounded-lg focus:border-blue-400"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Meals Grid */}
        <div className="grid grid-cols-1 mx-5 sm:mx-0 md:grid-cols-2 xl:grid-cols-4 gap-4 mt-2 sm:mt-5">
          {meals.map((meal) => (
            <div
              key={meal.idMeal}
              onClick={() =>
                setActiveMeal(activeMeal === meal.idMeal ? null : meal.idMeal)
              }
              className="group relative bg-white rounded-xl shadow-xl flex flex-col items-center text-center pt-2 sm:pt-20 mt-20 transition-all duration-300 hover:scale-105"
            >
              {/* Image */}
              <div
                className={`
                  absolute -top-10
                  w-80 h-80 sm:w-40 sm:h-40
                  rounded-full overflow-hidden shadow-2xl
                  transition-transform duration-700
                  
                  sm:group-hover:rotate-360 
                  ${activeMeal === meal.idMeal ? "rotate-360" : "rotate-0"} 
                  sm:rotate-0
                `}
              >
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title */}
              <h2 className="text-xl font-bold mt-4 mb-1 pt-90 sm:pt-15">
                {meal.strMeal}
              </h2>

              {/* Area */}
              {category === "All" && meal.strArea && (
                <div className="flex items-center justify-center gap-2 text-emerald-600 mb-4">
                  <svg
                    className="w-4 h-4"
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zM4 12c0-.899.156-1.762.431-2.569L6 11l2 2v2l2 2 1 1v1.931C7.061 19.436 4 16.072 4 12zm14.33 4.873C17.677 16.347 16.687 16 16 16v-1a2 2 0 0 0-2-2h-4v-3a2 2 0 0 0 2-2V7h1a2 2 0 0 0 2-2v-.411C17.928 5.778 20 8.65 20 12a7.947 7.947 0 0 1-1.67 4.873z" />
                  </svg>

                  <span className="text-sm font-medium">{meal.strArea}</span>
                </div>
              )}

              {/* Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();  
                  handleViewRecipe(meal.idMeal);
                }}
                className="mb-3 px-5 py-4 mx-10 md:mx-15 md:px-10 md:py-2 bg-emerald-700 text-white rounded-full hover:bg-emerald-500 transition-colors hover:cursor-pointer"
              >
                View Recipe
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

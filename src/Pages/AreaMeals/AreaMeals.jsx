import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function AreaMeals() {
  const { area } = useParams();
  const navigate = useNavigate();
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`)
      .then((res) => res.json())
      .then((data) => setMeals(data.meals))
      .catch(console.error);
  }, [area]);

  const handleMealClick = (mealId) => {
    navigate(`/mealdetails/${mealId}`);
  };

  return (
    <div className="sm:ml-64 min-h-screen px-6 py-6 dark:bg-gray-900">
      <button
        onClick={() => navigate(-1)}
        className="px-4 py-2 bg-amber-500 hover:bg-amber-300 hover:scale-105 hover:text-white
    dark:bg-gray-800 dark:hover:bg-gray-700 text-white font-bold rounded-lg
    hover:cursor-pointer
    
    hidden sm:flex sm:mt-0 "
      >
        Back
      </button>

      <h1 className="text-4xl font-bold mb-6 text-center sm:text-left text-gray-900 dark:text-white">
        Popular Meals in {area}
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {meals.map((meal) => (
          <div
            key={meal.idMeal}
            className="bg-white dark:bg-gray-800 rounded-xl shadow hover:scale-105 transition-transform p-4 text-center cursor-pointer"
            onClick={() => handleMealClick(meal.idMeal)}
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-32 object-cover rounded-lg mb-2"
            />
            <span className="text-lg font-semibold text-gray-800 dark:text-white">
              {meal.strMeal}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

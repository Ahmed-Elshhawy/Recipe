import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Ingredients() {
  const [ingredients, setIngredients] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/list.php?c=list")
      .then((res) => res.json())
      .then((data) => setIngredients(data.meals))
      .catch(console.error);
  }, []);

  const handleClick = (ingredient) => {
    navigate(`/ingredientmeals/${ingredient}`);
  };

  return (
    <div className="sm:ml-64 min-h-screen px-6 py-6">
      <button
        onClick={() => navigate(-1)}
        className="px-4 py-2 bg-amber-500 hover:bg-amber-300 hover:scale-105 hover:text-white text-white font-bold rounded-lg
    hover:cursor-pointer 
    hidden sm:flex sm:mt-0 "
      >
        Back
      </button>

      <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">
        Ingredients
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {ingredients.map((item, idx) => (
          <div
            key={idx}
            className="bg-orange-400 py-8 overflow-hidden rounded-xl shadow hover:scale-105 transition-transform px-4  text-center cursor-pointer"
            onClick={() => handleClick(item.strCategory)}
          >
            <span className="text-3xl font-semibold text-white">
              {item.strCategory}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

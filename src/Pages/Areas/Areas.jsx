import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Areas() {
  const [areas, setAreas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list")
      .then((res) => res.json())
      .then((data) => setAreas(data.meals))
      .catch(console.error);
  }, []);

  const handleClick = (area) => {
    navigate(`/area/${area}`);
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
        Select an Area
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-hidden">
        {areas.map((areaObj, idx) => (
          <div
            key={idx}
            className=" bg-orange-400 py-8 text-center cursor-pointer rounded-xl shadow hover:scale-105 transition-transform p-6 "
            onClick={() => handleClick(areaObj.strArea)}
          >
            <span className="text-3xl font-semibold text-white">
              {areaObj.strArea}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

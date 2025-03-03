"use client";


import Image from "next/image";
import { useState } from "react";

const Meals = () => {
  const [search, setSearch] = useState("");
  const [meals, setMeals] = useState([]);
  console.log('api here', meals);
  

  const loadData = async () => {
    if (!search.trim()) return; // Prevent empty search calls

    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      const data = await res.json();
      console.log("API Response:", data); // Debugging
      setMeals(data.meals || []); // Ensure meals is always an array
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div className="mt-4">
      <input
        onChange={handleChange}
        type="text"
        value={search}
        className="border outline-none px-6 py-2 border-gray-800 text-gray-500"
        placeholder="Search meals"
      />
      <button
        className="bg-blue-700 border border-transparent py-2 text-white px-4 mt-4 font-semibold"
        onClick={loadData} // Now API calls only on button click
      >
        Search
      </button>
      {/* Card Container */}
      <div className="grid grid-cols-1 gap-10 rounded md:grid-cols-3 mt-4">
        {meals.length > 0 ? (
          meals.map((meal) => (
            <div key={meal.idMeal} className="border p-4">
                <Image
              src={meal.strMealThumb}
              alt={meal.strMeal}
              width={300}
              height={200}
              className="w-full h-40 object-cover rounded-md"
            />
              <h3 className="text-lg font-semibold mt-2">{meal.strMeal}</h3>
              <p>{meal.strCategory}</p>
           
            </div>
          ))
        ) : (
          <p className="text-gray-500 mt-4">No meals found. Try another search.</p>
        )}
      </div>
    </div>
  );
};

export default Meals;

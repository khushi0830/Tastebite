import React from "react";
import { NavLink } from "react-router-dom";

const Mealcards = ({ detail }) => {
  return (
    <>
      {!detail ? (
        <p className="text-center text-gray-500 text-lg col-span-full">
          🍽️ No recipes found. Try searching for something else!
        </p>
      ) : (
        detail.map((curItem) => (
          <div
            key={curItem.idMeal}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl"
          >
            {/* Image */}
            <img
              src={curItem.strMealThumb}
              alt={curItem.strMeal}
              className="w-full h-56 object-cover"
            />

            {/* Content */}
            <div className="p-5 flex flex-col items-center">
              <h3 className="text-xl font-semibold text-gray-800 text-center mb-3">
                {curItem.strMeal}
              </h3>

              {/* View Recipe Button */}
              <NavLink
                to={`/${curItem.idMeal}`}
                className="px-5 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition font-medium shadow-md"
              >
                View Recipe
              </NavLink>
            </div>
          </div>
        ))
      )}
    </>
  );
};

export default Mealcards;

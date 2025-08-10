import React, { useState, useEffect } from "react";
import { useParams, NavLink } from "react-router-dom";

const Mealinfo = () => {
  const { mealid } = useParams();
  const [info, setInfo] = useState();

  useEffect(() => {
    const getInfo = async () => {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`
      );
      const data = await res.json();
      setInfo(data.meals[0]);
    };
    getInfo();
  }, [mealid]);

  return (
    <div className="mealinfo">
      {!info ? (
        <p className="text-center text-gray-500 text-lg">Data Not Found</p>
      ) : (
        <div className="relative">
          {/* Background Image */}
          <img
            src={info.strMealThumb}
            alt={info.strMeal}
            className="w-full h-[450px] object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Recipe Content Card */}
          <div className="relative max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8 -mt-20 z-10">
            <h1 className="text-4xl font-bold text-orange-700 mb-4 text-center">
              {info.strMeal}
            </h1>

            <h3 className="text-2xl font-semibold text-gray-800 mb-3">
              Instructions
            </h3>

            <div className="space-y-3 text-gray-700 leading-relaxed">
              {info.strInstructions
                .split("\r\n")
                .filter((inst) => inst.trim() !== "")
                .map((inst, index) => (
                  <p key={index}>
                    <span className="font-bold text-orange-500">
                      Step {index + 1}:
                    </span>{" "}
                    {inst.trim()}
                  </p>
                ))}
            </div>

            {/* Back Button */}
            <div className="mt-8 text-center">
              <NavLink
                to="/"
                className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full shadow-md transition"
              >
                ⬅ Back to Search
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Mealinfo;

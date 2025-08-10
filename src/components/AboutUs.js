import React from "react";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 py-12 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-orange-700 mb-6 text-center">
          About TastyBites 🍽️
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Welcome to <span className="font-semibold text-orange-500">TastyBites</span>, your go-to
          destination for discovering and enjoying mouth-watering recipes from
          around the world. Our mission is simple: to make cooking fun, easy,
          and delicious for everyone — whether you're a beginner in the kitchen
          or a seasoned chef.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          We believe that food is not just about taste, it's about the joy of
          creating, the warmth of sharing, and the memories made around the
          table. That's why every recipe on TastyBites is hand-picked, tested,
          and presented with love.
        </p>
        <h2 className="text-2xl font-semibold text-orange-600 mb-4">
          Why Choose Us?
        </h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>🍲 Thousands of recipes from different cuisines</li>
          <li>🛒 Ingredient-based recipe search</li>
          <li>📖 Step-by-step cooking instructions</li>
          <li>🌱 Recipes for every dietary preference</li>
        </ul>
      </div>
    </div>
  );
};

export default AboutUs;

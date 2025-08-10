import React, { useState } from "react";
import Mealcards from "./Mealcards";

const Mainpage = () => {
  const [data, setData] = useState();
  const [search, setSearch] = useState("");
  const [msg, setMsg] = useState("");

  const handleInput = (event) => {
    setSearch(event.target.value);
  };

  const myFun = async () => {
    if (search === "") {
      setMsg("🍽️ Please enter a dish name");
    } else {
      const get = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      const jsonData = await get.json();
      setData(jsonData.meals);
      setMsg("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100">
      {/* Navbar (Same as Landing Page) */}
      <nav className="flex justify-between items-center p-6 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-orange-600">🍽️ TastyBites</h1>
        <div className="space-x-6">
          <a href="/" className="text-gray-700 hover:text-orange-500 transition">
            Home
          </a>
          <a href="#recipes" className="text-gray-700 hover:text-orange-500 transition">
            Recipes
          </a>
          <a href="#about" className="text-gray-700 hover:text-orange-500 transition">
            About
          </a>
        </div>
      </nav>

      {/* Search Section */}
      <section className="flex flex-col items-center mt-12 px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-orange-700 mb-4 drop-shadow-lg">
          Find Your Next Favorite Dish
        </h2>
        <p className="text-lg text-gray-600 italic mb-8">
          “Cooking is love made visible.”
        </p>

        {/* Search Bar */}
        <div className="flex w-full max-w-2xl bg-white rounded-full shadow-lg overflow-hidden border border-orange-200">
          <input
            type="text"
            placeholder="🔍 Search by dish name..."
            className="flex-1 px-6 py-3 text-lg focus:outline-none text-[30px] text-black
            "
            onChange={handleInput}
          />
          <button
            onClick={myFun}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 transition-all font-semibold"
          >
            Search
          </button>
        </div>

        {/* Message */}
        {msg && <h4 className="mt-4 text-lg text-red-500 font-medium">{msg}</h4>}
      </section>

      {/* Recipes Section */}
      <section id="recipes" className="mt-12 px-4 pb-12 text-black">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full max-w-7xl mx-auto">
          <Mealcards detail={data} />
        </div>
      </section>
    </div>
  );
};

export default Mainpage;

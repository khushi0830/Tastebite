import React from "react";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 flex flex-col">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-orange-600">🍽️ TastyBites</h1>
        <div className="space-x-6">
          <a href="/receipe" className="text-gray-700 hover:text-orange-500 transition">
            Recipes
          </a>
          <a href="/about" className="text-gray-700 hover:text-orange-500 transition">
            About
          </a>
          <a href="/contact" className="text-gray-700 hover:text-orange-500 transition">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-16 flex-1">
        {/* Left Content */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-5xl font-extrabold text-orange-700 leading-tight">
            Discover Delicious Recipes <br /> for Every Taste
          </h2>
          <p className="text-lg text-gray-600">
            "Cooking is an art, but all art requires knowing something about the techniques and materials."
            <br />– Nathan Myhrvold
          </p>
          <p className="text-lg italic text-orange-500">
            “One cannot think well, love well, sleep well, if one has not dined well.”
          </p>
          <div className="space-x-4">
            <a
              href="/receipe"
              className="px-6 py-3 bg-orange-500 text-white rounded-full shadow-lg hover:bg-orange-600 transition"
            >
              Explore Recipes
            </a>
            <a
              href="/about"
              className="px-6 py-3 border border-orange-500 text-orange-500 rounded-full hover:bg-orange-50 transition"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 mt-10 md:mt-0">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="Delicious Food"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white shadow-inner p-6 text-center text-gray-500 text-sm">
        © 2025 TastyBites | “People who love to eat are always the best people."| By Khushi
      </footer>
    </div>
  );
};

export default LandingPage;

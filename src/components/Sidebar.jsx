import { useState } from "react";

export default function Sidebar({ darkMode, selectedCategories, onCategoryChange, selectedBrands, onBrandChange, selectedRatings, onRatingChange, price, onPriceChange }) {
  const textColor = darkMode ? "text-gray-200" : "text-gray-900";
  const bgColor = darkMode ? "bg-gray-800" : "bg-white";
  const borderColor = darkMode ? "border-gray-700" : "border-gray-200";

  const categories = ["Electronics", "Fashion", "Sports", "Home Appliances"];
  const brands = ["Apple", "Nike", "Samsung", "Adidas"];
  const ratings = ["4 & up", "3 & up", "2 & up"];

  return (
    <div className={`w-64 p-4 ${bgColor} shadow rounded space-y-6 transition-colors duration-300`}>
      <h2 className={`text-xl font-bold ${textColor}`}>Filters</h2>

      {/* Category */}
      <div>
        <h3 className={`font-semibold mb-2 ${textColor}`}>Category</h3>
        <ul className="space-y-1">
          {categories.map((cat) => (
            <li key={cat} className={`flex items-center space-x-2 ${textColor}`}>
              <input
                type="checkbox"
                className="accent-blue-500"
                checked={selectedCategories?.includes(cat)}
                onChange={() => onCategoryChange(cat)}
              />
              <span>{cat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Price */}
      <div>
        <h3 className={`font-semibold mb-2 ${textColor}`}>Max Price: ${price}</h3>
        <input
          type="range"
          min="0"
          max="5000"
          value={price}
          onChange={(e) => onPriceChange(Number(e.target.value))}
          className="w-full accent-blue-500"
        />
      </div>

      {/* Brands */}
      <div>
        <h3 className={`font-semibold mb-2 ${textColor}`}>Brands</h3>
        <ul className="space-y-1">
          {brands.map((brand) => (
            <li key={brand} className={`flex items-center space-x-2 ${textColor}`}>
              <input
                type="checkbox"
                className="accent-blue-500"
                checked={selectedBrands?.includes(brand)}
                onChange={() => onBrandChange(brand)}
              />
              <span>{brand}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Ratings */}
      <div>
        <h3 className={`font-semibold mb-2 ${textColor}`}>Rating</h3>
        <ul className="space-y-1">
          {ratings.map((rating) => (
            <li key={rating} className={`flex items-center space-x-2 ${textColor}`}>
              <input
                type="checkbox"
                className="accent-blue-500"
                checked={selectedRatings?.includes(rating)}
                onChange={() => onRatingChange(rating)}
              />
              <span>{rating}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

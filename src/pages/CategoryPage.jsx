import { useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Laptop", price: 1200, category: "Electronics", image: "/images/Laptop.jpg" },
  { id: 2, name: "Shoes", price: 80, category: "Fashion", image: "/images/shoes.jpg" },
  { id: 3, name: "Watch", price: 200, category: "Fashion", image: "/images/Watch.jpg" },
  { id: 4, name: "Headphones", price: 150, category: "Electronics", image: "/images/headphones.jpg" },
  { id: 5, name: "Bag", price: 90, category: "Fashion", image: "/images/16.jpg" },
  { id: 6, name: "Sunglasses", price: 120, category: "Fashion", image: "/images/Sunglasses.jpg" },
  { id: 7, name: "Home", price: 200, category: "Home Appliances", image: "/images/Home1.jpg" },
  { id: 8, name: "Home", price: 250, category: "Home Appliances", image: "/images/Home2.jpg" },
  { id: 9, name: "Home", price: 460, category: "Home Appliances", image: "/images/Home3.jpg" },
  { id: 10, name: "SportsShoes", price: 4260, category: "Sports", image: "/images/shoes1.jpg" },
  { id: 11, name: "SportShoes", price: 4560, category: "Sports", image: "/images/shoes 2.jpg" },
  { id: 12, name: "SportShoes", price: 3460, category: "Sports", image: "/images/shoes3.jpg" },
  { id: 13, name: "iPhone", price: 3460, category: "Electronics", image: "/images/Iphone.jpg" },
  { id: 14, name: "Mobile", price: 3460, category: "Electronics", image: "/images/mobile.jpg" },
];

export default function CategoryPage({ darkMode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sortOption, setSortOption] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const productsPerPage = 4;

  // Handle category selection
  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
    setCurrentPage(1); // reset pagination
  };

  // Filter products by selected categories
  const filteredProducts =
    selectedCategories.length > 0
      ? products.filter((p) => selectedCategories.includes(p.category))
      : products;

  // Pagination
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}>
      <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} darkMode={darkMode} />

      <div className="flex gap-6 p-6">
        <Sidebar
          darkMode={darkMode}
          sidebarOpen={sidebarOpen}
          selectedCategories={selectedCategories}
          onCategoryChange={handleCategoryChange}
        />

        <main className="flex-1">
          {/* Sorting */}
          <div className={`flex justify-between items-center mb-4 ${darkMode ? "text-gray-200" : "text-gray-900"}`}>
            <h2 className="text-xl font-bold">Products</h2>
            <div>
              <label className="mr-2 font-semibold">Sort By:</label>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className={`border rounded px-2 py-1 ${darkMode ? "bg-gray-700 text-gray-200 border-gray-600" : "bg-white text-gray-900 border-gray-300"}`}
              >
                <option value="default">Default</option>
                <option value="priceLowHigh">Price: Low to High</option>
                <option value="priceHighLow">Price: High to Low</option>
                <option value="nameAZ">Name: A-Z</option>
                <option value="nameZA">Name: Z-A</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentProducts.map((p) => (
              <ProductCard key={p.id} product={p} darkMode={darkMode} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: Math.ceil(filteredProducts.length / productsPerPage) }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 border rounded transition-colors duration-300 ${
                  currentPage === i + 1
                    ? "bg-blue-500 text-white"
                    : darkMode
                    ? "bg-gray-700 text-gray-200 border-gray-600"
                    : "bg-white text-gray-900 border-gray-300"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

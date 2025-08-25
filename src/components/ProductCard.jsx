export default function ProductCard({ product, darkMode }) {
  const textColor = darkMode ? "text-gray-200" : "text-gray-900";
  const priceColor = darkMode ? "text-gray-300" : "text-gray-500";
  const bgColor = darkMode ? "bg-gray-800" : "bg-white";

  return (
    <div className={`shadow rounded overflow-hidden relative group flex flex-col ${bgColor} transition-colors duration-300`}>
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>

      {/* Hover actions */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
        <button className={`p-1 rounded shadow hover:bg-gray-100 dark:hover:bg-gray-700 ${bgColor}`}>❤️</button>
        <button className={`p-1 rounded shadow hover:bg-gray-100 dark:hover:bg-gray-700 ${bgColor}`}>👁️</button>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <h3 className={`text-lg font-semibold ${textColor}`}>{product.name}</h3>
        <p className={`${priceColor}`}>${product.price}</p>
        <button className="mt-auto bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

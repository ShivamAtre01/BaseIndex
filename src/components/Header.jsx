import { useState } from "react";

export default function Header({ onToggleSidebar }) {
  const [search, setSearch] = useState("");

  return (
    <header className="bg-white shadow p-4 flex items-center justify-between sticky top-0 z-50">
      <div className="text-2xl font-bold text-blue-500">Multikart</div>

      <div className="flex-1 mx-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        className="sm:hidden bg-blue-500 text-white px-3 py-2 rounded"
        onClick={onToggleSidebar}
      >
        ☰
      </button>
    </header>
  );
}

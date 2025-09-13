import { useState, useEffect } from "react";
import { fetchRestaurants } from "../services/api";

export default function RestaurantList({ onSelectRestaurant }) {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");
  const [order, setOrder] = useState("asc");

  useEffect(() => {
    const loadRestaurants = async () => {
      try {
        const data = await fetchRestaurants();
        setRestaurants(data);
      } catch (err) {
        console.error(err);
        setRestaurants([]);
      }
    };
    loadRestaurants();
  }, []);

  const filteredAndSorted = restaurants
    .filter(
      (r) =>
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.location.toLowerCase().includes(search.toLowerCase()) ||
        r.cuisine.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const valA = a[sort]?.toLowerCase() || "";
      const valB = b[sort]?.toLowerCase() || "";
      if (order === "desc") return valB.localeCompare(valA);
      return valA.localeCompare(valB);
    });

  return (
    <div className="p-4 bg-gray-50 rounded-lg shadow mb-6">
      <h2 className="text-xl font-bold mb-4">Restaurants</h2>

      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <input
          type="text"
          placeholder="Search restaurants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-3 py-2 border rounded"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="px-3 py-2 border rounded"
        >
          <option value="name">Sort by Name</option>
          <option value="location">Sort by Location</option>
          <option value="cuisine">Sort by Cuisine</option>
        </select>
        <select
          value={order}
          onChange={(e) => setOrder(e.target.value)}
          className="px-3 py-2 border rounded"
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Location</th>
              <th className="px-4 py-2 text-left">Cuisine</th>
              <th className="px-4 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSorted.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-4 text-center text-gray-500">
                  No restaurants found
                </td>
              </tr>
            ) : (
              filteredAndSorted.map((restaurant) => (
                <tr key={restaurant.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{restaurant.name}</td>
                  <td className="px-4 py-2">{restaurant.location}</td>
                  <td className="px-4 py-2">{restaurant.cuisine}</td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => onSelectRestaurant(restaurant)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      View Trends
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

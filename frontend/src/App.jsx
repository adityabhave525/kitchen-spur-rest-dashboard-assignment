import { useState } from "react";
import RestaurantList from "./components/RestaurantList";
import TrendsChart from "./components/TrendsChart";
import TopRestaurants from "./components/TopRestaurants";

export default function App() {
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [dateRange, setDateRange] = useState({
    start: "2025-06-01",
    end: "2025-06-30",
  });

  const handleSelectRestaurant = (restaurant) => {
    setSelectedRestaurant(restaurant);
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setDateRange((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow p-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Restaurant Analytics Dashboard
        </h1>
        <p className="text-gray-600 mt-1">
          Track orders, revenue, and trends across your restaurants
        </p>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Date Range Filter */}
        <div className="bg-white p-4 rounded-lg shadow flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Date
            </label>
            <input
              type="date"
              name="start"
              value={dateRange.start}
              onChange={handleDateChange}
              className="px-3 py-2 border rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Date
            </label>
            <input
              type="date"
              name="end"
              value={dateRange.end}
              onChange={handleDateChange}
              className="px-3 py-2 border rounded"
            />
          </div>
        </div>

        {/* Restaurant List */}
        <RestaurantList onSelectRestaurant={handleSelectRestaurant} />

        {/* Trends Chart */}
        <TrendsChart
          selectedRestaurant={selectedRestaurant}
          dateRange={dateRange}
        />

        {/* Top 3 Restaurants */}
        <TopRestaurants dateRange={dateRange} />
      </main>
    </div>
  );
}

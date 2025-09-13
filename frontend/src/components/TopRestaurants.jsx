import { useState, useEffect } from "react";
import { fetchTopRestaurants } from "../services/api";

export default function TopRestaurants({ dateRange }) {
  const [topRestaurants, setTopRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadTop = async () => {
      setLoading(true);
      try {
        const data = await fetchTopRestaurants(dateRange.start, dateRange.end);
        const fixedData = data.map((rest) => ({
          ...rest,
          total_revenue: parseFloat(rest.total_revenue),
        }));
        setTopRestaurants(fixedData);
      } catch (err) {
        console.error(err);
        setTopRestaurants([]);
      } finally {
        setLoading(false);
      }
    };

    loadTop();
  }, [dateRange]);

  if (loading) {
    return (
      <div className="p-4 bg-gray-50 rounded-lg shadow text-center">
        Loading top restaurants...
      </div>
    );
  }

  if (topRestaurants.length === 0) {
    return (
      <div className="p-4 bg-gray-50 rounded-lg shadow text-center text-gray-500">
        No data available for selected date range.
      </div>
    );
  }

  return (
    <div className="p-4 bg-gray-50 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Top 3 Restaurants by Revenue</h2>
      <ul className="space-y-2">
        {topRestaurants.map((rest) => (
          <li
            key={rest.id}
            className="bg-white p-3 rounded shadow flex justify-between items-center"
          >
            <span className="font-medium">{rest.name}</span>
            <span className="text-sm font-bold text-green-600">
              ₹{rest.total_revenue.toFixed(2)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

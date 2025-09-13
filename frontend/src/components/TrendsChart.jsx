import { useState, useEffect } from "react";
import { fetchTrends } from "../services/api";

export default function TrendsChart({ selectedRestaurant, dateRange }) {
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedRestaurant) return;

    const loadTrends = async () => {
      setLoading(true);
      try {
        const data = await fetchTrends(
          selectedRestaurant.id,
          dateRange.start,
          dateRange.end
        );
        setTrends(data);
      } catch (err) {
        console.error("Failed to fetch trends:", err);
        setTrends([]);
      } finally {
        setLoading(false);
      }
    };

    loadTrends();
  }, [selectedRestaurant, dateRange]);

  if (!selectedRestaurant) {
    return (
      <div className="p-4 bg-gray-50 rounded-lg shadow text-center text-gray-600">
        Select a restaurant to view daily trends.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-4 bg-gray-50 rounded-lg shadow text-center">
        Loading trends...
      </div>
    );
  }

  if (trends.length === 0) {
    return (
      <div className="p-4 bg-gray-50 rounded-lg shadow text-center text-red-600 font-medium">
        No orders found for this restaurant in the selected date range.
        <br />
        Try selecting a different restaurant or check your data in the database.
      </div>
    );
  }

  return (
    <div className="p-4 bg-gray-50 rounded-lg shadow mb-6">
      <h2 className="text-xl font-bold mb-4">
        Trends for {selectedRestaurant.name}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow text-center">
          <div className="text-sm text-gray-600">Daily Orders</div>
          <div className="text-2xl font-bold mt-1">
            {trends.reduce((sum, day) => sum + day.order_count, 0)}
          </div>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <div className="text-sm text-gray-600">Total Revenue</div>
          <div className="text-2xl font-bold mt-1">
            ₹
            {trends.reduce((sum, day) => sum + day.total_revenue, 0).toFixed(2)}
          </div>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <div className="text-sm text-gray-600">Avg Order Value</div>
          <div className="text-2xl font-bold mt-1">
            ₹
            {(
              trends.reduce((sum, day) => sum + day.avg_order_value, 0) /
              trends.length
            ).toFixed(2)}
          </div>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <div className="text-sm text-gray-600">Peak Hour (Avg)</div>
          <div className="text-2xl font-bold mt-1">
            {Math.round(
              trends.reduce((sum, day) => sum + (day.peak_hour || 0), 0) /
                trends.length
            )}
            :00
          </div>
        </div>
      </div>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {trends.map((day) => (
          <div
            key={day.date}
            className="bg-white p-3 rounded shadow flex justify-between items-center"
          >
            <span className="font-medium">{day.date}</span>
            <span className="text-sm">
              Orders: {day.order_count} | Revenue: ₹
              {day.total_revenue.toFixed(2)} | Peak: {day.peak_hour}:00
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

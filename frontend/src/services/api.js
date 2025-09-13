const BASE_URL = "http://localhost:3000/api";

export const fetchRestaurants = async () => {
  const res = await fetch(`${BASE_URL}/restaurants`);
  if (!res.ok) throw new Error("Failed to fetch restaurants");
  return res.json();
};

export const fetchTrends = async (restaurantId, startDate, endDate) => {
  const params = new URLSearchParams({
    restaurant_id: restaurantId,
    start_date: startDate,
    end_date: endDate,
  });
  const res = await fetch(`${BASE_URL}/trends?${params}`);
  if (!res.ok) throw new Error("Failed to fetch trends");
  return res.json();
};

export const fetchTopRestaurants = async (startDate, endDate) => {
  const params = new URLSearchParams({
    start_date: startDate,
    end_date: endDate,
  });
  const res = await fetch(`${BASE_URL}/top-restaurants?${params}`);
  if (!res.ok) throw new Error("Failed to fetch top restaurants");
  return res.json();
};

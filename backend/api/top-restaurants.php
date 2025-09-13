<?php

require_once 'config.php';

header('Content-Type: application/json');

$startDate = $_GET['start_date'] ?? null;
$endDate = $_GET['end_date'] ?? null;

if (!$startDate) {
    $startDate = date('Y-m-d', strtotime('-6 days'));
}
if (!$endDate) {
    $endDate = date('Y-m-d');
}

$db = getDb();

$sql = "
    SELECT 
        r.id,
        r.name,
        SUM(o.order_amount) as total_revenue,
        COUNT(o.id) as total_orders
    FROM restaurants r
    JOIN orders o ON r.id = o.restaurant_id
    WHERE DATE(o.order_time) BETWEEN :start_date AND :end_date
    GROUP BY r.id, r.name
    ORDER BY total_revenue DESC
    LIMIT 3
";

$stmt = $db->prepare($sql);
$stmt->execute([
    ':start_date' => $startDate,
    ':end_date' => $endDate
]);

$topRestaurants = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($topRestaurants);

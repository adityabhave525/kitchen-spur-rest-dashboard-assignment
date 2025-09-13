<?php

require_once 'config.php';

header('Content-Type: application/json');

$restaurantId = $_GET['restaurant_id'] ?? null;
$startDate = $_GET['start_date'] ?? null;
$endDate = $_GET['end_date'] ?? null;

if (!$restaurantId) {
    http_response_code(400);
    echo json_encode(['error' => 'restaurant_id is required']);
    exit;
}

$db = getDb();

if (!$startDate) {
    $startDate = date('Y-m-d', strtotime('-6 days'));
}
if (!$endDate) {
    $endDate = date('Y-m-d');
}

$sql = "
    SELECT 
        DATE(order_time) as date,
        COUNT(*) as order_count,
        SUM(order_amount) as total_revenue,
        AVG(order_amount) as avg_order_value,
        HOUR(order_time) as hour
    FROM orders 
    WHERE restaurant_id = :restaurant_id 
      AND DATE(order_time) BETWEEN :start_date AND :end_date
    GROUP BY DATE(order_time), HOUR(order_time)
    ORDER BY date ASC, hour ASC
";

$stmt = $db->prepare($sql);
$stmt->execute([
    ':restaurant_id' => (int)$restaurantId,
    ':start_date' => $startDate,
    ':end_date' => $endDate
]);

$rawData = $stmt->fetchAll(PDO::FETCH_ASSOC);

$trends = [];
$dates = [];

$current = strtotime($startDate);
$end = strtotime($endDate);
while ($current <= $end) {
    $date = date('Y-m-d', $current);
    $dates[] = $date;
    $trends[$date] = [
        'date' => $date,
        'order_count' => 0,
        'total_revenue' => 0,
        'avg_order_value' => 0,
        'peak_hour' => null
    ];
    $current = strtotime('+1 day', $current);
}

foreach ($rawData as $row) {
    $date = $row['date'];
    $hour = (int)$row['hour'];

    if (!isset($trends[$date])) {
        $trends[$date] = [
            'date' => $date,
            'order_count' => 0,
            'total_revenue' => 0,
            'avg_order_value' => 0,
            'peak_hour' => null
        ];
    }

    $trends[$date]['order_count'] += 1;
    $trends[$date]['total_revenue'] += (float)$row['total_revenue'];
    $trends[$date]['avg_order_value'] = (float)$row['avg_order_value'];
}

$hourlyData = [];
foreach ($rawData as $row) {
    $date = $row['date'];
    $hour = (int)$row['hour'];
    $count = 1;
    if (!isset($hourlyData[$date])) {
        $hourlyData[$date] = [];
    }
    if (!isset($hourlyData[$date][$hour])) {
        $hourlyData[$date][$hour] = 0;
    }
    $hourlyData[$date][$hour]++;
}

foreach ($hourlyData as $date => $hours) {
    arsort($hours);
    $peakHour = key($hours);
    $trends[$date]['peak_hour'] = (int)$peakHour;
}

$result = array_values($trends);

echo json_encode($result);

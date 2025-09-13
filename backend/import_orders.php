<?php

require_once '../config.php';

$pdo = getDb();
$orders = loadJson('orders.json');

if (!$orders) {
    die("Error: Could not read or decode orders.json");
}

try {
    $stmt = $pdo->prepare(
        "INSERT INTO orders (id, restaurant_id, order_amount, order_time) VALUES (:id, :restaurant_id, :order_amount, :order_time)"
    );

    foreach ($orders as $order) {
        $stmt->execute([
            ':id' => $order['id'],
            ':restaurant_id' => $order['restaurant_id'],
            ':order_amount' => $order['order_amount'],
            ':order_time' => $order['order_time']
        ]);
    }

    echo "Successfully imported orders data.";
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to import orders: ' . $e->getMessage()]);
}

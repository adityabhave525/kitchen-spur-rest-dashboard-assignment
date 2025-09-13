<?php

require_once '../config.php';

$pdo = getDb();
$restaurants = loadJson('restaurants.json');

if (!$restaurants) {
    die("Error: Could not read or decode restaurants.json");
}

try {
    $stmt = $pdo->prepare(
        "INSERT INTO restaurants (id, name, location, cuisine) VALUES (:id, :name, :location, :cuisine)"
    );

    foreach ($restaurants as $restaurant) {
        $stmt->execute([
            ':id' => $restaurant['id'],
            ':name' => $restaurant['name'],
            ':location' => $restaurant['location'],
            ':cuisine' => $restaurant['cuisine']
        ]);
    }

    echo "Successfully imported restaurants data.";
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to import restaurants: ' . $e->getMessage()]);
}

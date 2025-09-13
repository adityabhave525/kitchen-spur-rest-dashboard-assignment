<?php

require_once 'config.php';

header('Content-Type: application/json');

$restaurants = loadJson('restaurants.json');

if ($restaurants === null) {
    $db = getDb();
    $stmt = $db->query("SELECT id, name, location, cuisine FROM restaurants ORDER BY name");
    $restaurants = $stmt->fetchAll(PDO::FETCH_ASSOC);
}

$search = $_GET['search'] ?? '';
$sort = $_GET['sort'] ?? 'name';
$order = $_GET['order'] ?? 'asc';

if (!empty($search)) {
    $search = strtolower($search);
    $restaurants = array_filter($restaurants, function ($r) use ($search) {
        return stripos($r['name'], $search) !== false ||
            stripos($r['location'], $search) !== false ||
            stripos($r['cuisine'], $search) !== false;
    });
    $restaurants = array_values($restaurants);
}

usort($restaurants, function ($a, $b) use ($sort, $order) {
    $valA = $a[$sort] ?? '';
    $valB = $b[$sort] ?? '';

    if ($order === 'desc') {
        return strcasecmp($valB, $valA);
    }
    return strcasecmp($valA, $valB);
});

echo json_encode($restaurants);

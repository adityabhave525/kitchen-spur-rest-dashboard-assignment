<?php

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path = trim($path, '/');

switch ($path) {
    case 'api/restaurants':
        require_once 'api/restaurants.php';
        break;
    case 'api/trends':
        require_once 'api/trends.php';
        break;
    case 'api/top-restaurants':
        require_once 'api/top-restaurants.php';
        break;
    default:
        http_response_code(404);
        echo json_encode(['error' => 'Endpoint not found']);
        break;
}

<?php

define('DB_HOST', 'localhost');
define('DB_NAME', 'restaurant_analytics_db');
define('DB_USER', 'root');
define('DB_PASS', '');

function getDb()
{
    try {
        $pdo = new PDO(
            "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
            DB_USER,
            DB_PASS,
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
        );
        return $pdo;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database connection failed']);
        exit;
    }
}

function loadJson($file)
{
    $path = __DIR__ . '/data/' . $file;
    if (!file_exists($path)) {
        return null;
    }
    $json = file_get_contents($path);
    return json_decode($json, true);
}

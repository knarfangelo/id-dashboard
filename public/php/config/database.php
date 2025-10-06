<?php
$dsn = "mysql:host=localhost:3306;dbname=integridaddemocratica;charset=utf8mb4";
$user = "root";
$pass = "mysql";

try {
    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);
} catch (PDOException $e) {
    die("Error de conexión: " . $e->getMessage());
}

return $pdo;

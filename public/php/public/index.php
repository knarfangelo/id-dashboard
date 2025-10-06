<?php
// Cargar clases manualmente

use App\Controllers\CENMiembrosController;
use App\Repositories\CENMiembrosRepository;
use App\Services\CENMiembrosServices;

require_once __DIR__ . '/../models/CENMiembros.php';
require_once __DIR__ . '/../repositories/CENMiembrosRepository.php';
require_once __DIR__ . '/../services/CENMiembrosServices.php';
require_once __DIR__ . '/../controllers/CENMiembrosController.php';

// Cargar conexión a BD
$pdo = require __DIR__ . '/../config/database.php';

// Instanciar dependencias
$repo = new CENMiembrosRepository($pdo);
$service = new CENMiembrosServices($repo);
$controller = new CENMiembrosController($service);

// Router muy simple
$path = $_GET['path'] ?? '';

switch ($path) {
    case 'cen/listar':
        $controller->index();
        break;

    case 'cen/ver':
        $codigo = $_GET['codigo'] ?? '';
        $controller->show($codigo);
        break;

    case 'cen/crear':
        $data = $_POST; // {codigo, nombres, apellidos, ...}
        $ok = $service->registrarMiembro($data);
        echo json_encode(['success' => $ok]);
        break;

    default:
        http_response_code(404);
        echo json_encode(['error' => 'Ruta no encontrada']);
}

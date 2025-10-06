<?php
namespace App\Controllers;

use App\Services\CENMiembrosServices;

class CENMiembrosController {
    private CENMiembrosServices $service;

    public function __construct(CENMiembrosServices $service) {
        $this->service = $service;
    }

    public function index() {
        $miembros = $this->service->listarMiembros();
        header('Content-Type: application/json');
        echo json_encode(array_map(fn($m) => $m->toArray(), $miembros));
    }

    public function show($codigo) {
        $miembro = $this->service->obtenerPorCodigo($codigo);
        header('Content-Type: application/json');
        echo $miembro ? json_encode($miembro->toArray()) : json_encode(['error' => 'No encontrado']);
    }

    public function update($codigo, $data) {
        // Implementar actualización si es necesario
        $miembro = $this->service->obtenerPorCodigo($codigo);
    }
}

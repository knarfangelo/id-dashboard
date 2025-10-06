<?php
namespace App\Services;

use App\Models\CENMiembros;
use App\Repositories\CENMiembrosRepository;

class CENMiembrosServices {
    private CENMiembrosRepository $repo;

    public function __construct(CENMiembrosRepository $repo) {
        $this->repo = $repo;
    }

    public function listarMiembros(): array {
        return $this->repo->findAll();
    }

    public function obtenerPorCodigo(string $codigo): ?CENMiembros {
        return $this->repo->findByCodigo($codigo);
    }

    public function registrarMiembro(array $data): bool {
        // Aquí podrías generar código único, validar etc.
        $miembro = CENMiembros::fromArray($data);
        return $this->repo->save($miembro);
    }
}

<?php
namespace App\Repositories;

use App\Models\CEN;
use App\Models\CENMiembros;
use PDO;

class CENMiembrosRepository {
    private PDO $db;

    public function __construct(PDO $db) {
        $this->db = $db;
    }

    public function findAll(): array {
        $stmt = $this->db->query("SELECT * FROM cen ORDER BY orden ASC");
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return array_map(fn($row) => CENMiembros::fromArray($row), $rows);
    }

    public function findByCodigo(string $codigo): ?CENMiembros {
        $stmt = $this->db->prepare("SELECT * FROM cen WHERE codigo = :codigo");
        $stmt->execute(['codigo' => $codigo]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        return $row ? CENMiembros::fromArray($row) : null;
    }

    public function save(CENMiembros $miembro): bool {
        $stmt = $this->db->prepare("
            INSERT INTO cen (codigo, nombres, apellidos, cargo, orden, frase, imagen)
            VALUES (:codigo, :nombres, :apellidos, :cargo, :orden, :frase, :imagen)
        ");
        return $stmt->execute($miembro->toArray());
    }
}

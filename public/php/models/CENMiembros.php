<?php
namespace App\Models;

class CENMiembros {

    private string $codigo;
    private string $nombres;
    private string $apellidos;
    private string $cargo;
    private int $orden;
    private string $frase;
    private string $imagen;

    public function __construct(
        string $codigo,
        string $nombres,
        string $apellidos,
        string $cargo,
        int $orden,
        string $frase,
        string $imagen
    ) {
        $this->codigo = $codigo;
        $this->nombres = $nombres;
        $this->apellidos = $apellidos;
        $this->cargo = $cargo;
        $this->orden = $orden;
        $this->frase = $frase;
        $this->imagen = $imagen;
    }

    // Getters
    public function getCodigo(): string { return $this->codigo; }
    public function getNombres(): string { return $this->nombres; }
    public function getApellidos(): string { return $this->apellidos; }
    public function getCargo(): string { return $this->cargo; }
    public function getOrden(): int { return $this->orden; }
    public function getFrase(): string { return $this->frase; }
    public function getImagen(): string { return $this->imagen; }

    // Helper para arrays
    public static function fromArray(array $data): CENMiembros {
        return new CENMiembros(
            $data['codigo'] ?? '',
            $data['nombres'] ?? '',
            $data['apellidos'] ?? '',
            $data['cargo'] ?? '',
            (int)($data['orden'] ?? 0),
            $data['frase'] ?? '',
            $data['imagen'] ?? ''
        );
    }

    public function toArray(): array {
        return [
            'codigo' => $this->codigo,
            'nombres' => $this->nombres,
            'apellidos' => $this->apellidos,
            'cargo' => $this->cargo,
            'orden' => $this->orden,
            'frase' => $this->frase,
            'imagen' => $this->imagen,
        ];
    }
}

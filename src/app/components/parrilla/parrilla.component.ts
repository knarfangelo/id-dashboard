import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { MiembroCEN } from '../../services/MiembroCEN.service';

@Component({
  selector: 'app-parrilla',
  templateUrl: './parrilla.component.html',
  styleUrl: './parrilla.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParrillaComponent implements OnChanges {
  @Input() miembros: MiembroCEN[] | null = []; // Recibe los miembros desde el padre
  miembrosEdit: MiembroCEN[] = [];              // Copia editable

  columnas = 4; // Número de columnas fijas

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['miembros'] && this.miembros) {
      // Clonar y ordenar cuando cambian los miembros
      const ordenados = [...this.miembros].sort((a, b) => a.orden - b.orden);
      this.miembrosEdit = [...ordenados];
    }
  }

  private actualizarOrden(nuevos: MiembroCEN[]) {
    this.miembrosEdit = nuevos.map((m, i) => ({ ...m, orden: i + 1 }));
  }

  moverIzquierda(index: number) {
    const arr = [...this.miembrosEdit];
    const col = index % this.columnas;
    if (col > 0) {
      [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];
      this.actualizarOrden(arr);
    }
  }

  moverDerecha(index: number) {
    const arr = [...this.miembrosEdit];
    const col = index % this.columnas;
    if (col < this.columnas - 1 && index < arr.length - 1) {
      [arr[index + 1], arr[index]] = [arr[index], arr[index + 1]];
      this.actualizarOrden(arr);
    }
  }

  moverArriba(index: number) {
    const arr = [...this.miembrosEdit];
    if (index - this.columnas >= 0) {
      [arr[index - this.columnas], arr[index]] = [arr[index], arr[index - this.columnas]];
      this.actualizarOrden(arr);
    }
  }

  moverAbajo(index: number) {
    const arr = [...this.miembrosEdit];
    if (index + this.columnas < arr.length) {
      [arr[index + this.columnas], arr[index]] = [arr[index], arr[index + this.columnas]];
      this.actualizarOrden(arr);
    }
  }

  // 🔹 Botones (puedes conectar con tu servicio aquí)
  guardarCambios() {
    console.log('Guardar cambios', this.miembrosEdit);
    // this.miembrosService.actualizarOrden(this.miembrosEdit);
  }

  resetearOrden() {
    if (this.miembros) {
      this.miembrosEdit = [...this.miembros].sort((a, b) => a.orden - b.orden);
    }
  }

  naturalizarOrden() {
    this.miembrosEdit = this.miembrosEdit.map((m, i) => ({ ...m, orden: i + 1 }));
  }

  cerrar() {
    console.log('Cerrar editor');
    // lógica para cerrar modal o panel
  }
}

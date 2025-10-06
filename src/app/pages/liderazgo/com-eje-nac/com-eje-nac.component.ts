import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CardviewComponent } from "../../../components/cardview/cardview.component";
import { AsyncPipe } from '@angular/common';
import { MiembroCEN, MiembroCENService } from '../../../services/MiembroCEN.service';
import { Observable } from 'rxjs';
import { DialogModule } from "primeng/dialog";
import { FormsModule } from '@angular/forms';
import { ParrillaComponent } from "../../../components/parrilla/parrilla.component";

@Component({
  selector: 'app-com-eje-nac',
  standalone: true,
  imports: [CardviewComponent, AsyncPipe, DialogModule, FormsModule, ParrillaComponent],
  templateUrl: './com-eje-nac.component.html',
  styleUrl: './com-eje-nac.component.scss',
})
export class ComEjeNacComponent implements OnInit {


  codigo: string = '';
  nombres: string = '';
  apellidos: string = '';
  cargo: string = '';
  orden: number = 0;
  fraseInspiradora: string = '';
  imagen: string = '';

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>; 

  miembros$: Observable<MiembroCEN[]> | undefined;

  constructor(private miembroCENService: MiembroCENService) {}

  ngOnInit(): void {
    this.miembros$ = this.miembroCENService.getMiembros();
     
  }

  visibleAgregar: boolean = false;
  visibleParrilla: boolean = false;

  crearCodigo(nombres?: string, apellidos?: string): string {
    const nombre = (nombres ?? '').trim().replace(/\s+/g, '').toUpperCase();
    const apellido = `${(apellidos ?? '').trim().replace(/\s+/g, '').toUpperCase()}`;


    // Fecha en formato día, mes, año (ej: 03102025)
    const hoy = new Date();
    const dia = String(hoy.getDate()).padStart(2, '0');
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const anio = hoy.getFullYear();

    const fecha = `${dia}${mes}${anio}`;


    this.miembroActualizar.codigo = `CEN-${nombre}-${apellido}-${fecha}`;

    return this.miembroActualizar.codigo;
  }




  // objeto temporal solo para edición
  miembroActualizar: any = {
    
  };

  showDialogParrilla() {
    this.visibleParrilla = true;
  }

  showDialogAgregar() {
    this.miembroActualizar = {
      codigo: this.codigo,
      nombres: this.nombres,
      apellidos: this.apellidos,
      cargo: this.cargo,
      orden: this.orden,
      fraseInspiradora: this.fraseInspiradora,
      imagen: this.imagen
    };
    this.visibleAgregar = true;
    }

  resetearFormulario() {

  if (this.fileInput) {
    this.fileInput.nativeElement.value = '';
  }

  this.miembroActualizar = {
    nombres: this.nombres,
    apellidos: this.apellidos,
    cargo: this.cargo,
    orden: this.orden,
    fraseInspiradora: this.fraseInspiradora,
    imagen: this.imagen
  };


}


   onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      console.log('Archivo seleccionado:', file.name);

      const reader = new FileReader();
      reader.onload = () => {
        this.miembroActualizar.imagen = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }







  
}

import { ChangeDetectionStrategy, Component, ElementRef, input, Input, OnInit, ViewChild } from '@angular/core';
import { DialogModule } from 'primeng/dialog';

import { FormsModule } from '@angular/forms';
import { MiembroCENService } from '../../services/MiembroCEN.service';
@Component({
  selector: 'app-cardview',
  imports: [DialogModule, FormsModule
  ],
  templateUrl: './cardview.component.html',
  styleUrl: './cardview.component.scss',
})
export class CardviewComponent  {

  @Input() codigo!: string;
  @Input() nombres!: string;
  @Input() apellidos!: string;
  @Input() cargo!: string;
  @Input() orden!: number;
  @Input() fraseInspiradora: string = 'FRASE INSPIRADORA';
  @Input() imagen!: string;

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>; 

  visibleVer = false;
  visibleActualizar = false;
  visibleEliminar = false;

  // objeto temporal solo para edición
  miembroEdit: any = {};


  constructor(private miembroCENService: MiembroCENService) {}

  showDialogActualizar() {
    this.miembroEdit = {
      nombres: this.nombres,
      apellidos: this.apellidos,
      cargo: this.cargo,
      orden: this.orden,
      fraseInspiradora: this.fraseInspiradora,
      imagen: this.imagen
    };
    this.visibleActualizar = true;
  }



  showDialogVer() { this.visibleVer = true; }
  showDialogEliminar() { this.visibleEliminar = true; }

  resetearFormulario() {

    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
    
    this.miembroEdit = {
      nombres: this.nombres,
      apellidos: this.apellidos,
      cargo: this.cargo,
      orden: this.orden,
      fraseInspiradora: this.fraseInspiradora,
      imagen: this.imagen
    };

  }

actualizarMiembro() {

  this.visibleActualizar = false;
  
  this.nombres = this.miembroEdit.nombres;
  this.apellidos = this.miembroEdit.apellidos;
  this.cargo = this.miembroEdit.cargo;
  this.orden = this.miembroEdit.orden;
  this.fraseInspiradora = this.miembroEdit.fraseInspiradora;
  this.imagen = this.miembroEdit.imagen;

  const formData = new FormData();
  formData.append('nombres', this.nombres);
  formData.append('apellidos', this.apellidos);
  formData.append('cargo', this.cargo);
  formData.append('orden', this.orden.toString());
  formData.append('frase', this.fraseInspiradora);

  if (this.fileInput.nativeElement.files?.length) {
    formData.append('imagen', this.fileInput.nativeElement.files[0]); 
  }

  // 👀 Mostrar lo que realmente se está enviando
  console.log('Datos a actualizar:');
  for (const pair of formData.entries()) {
    console.log(pair[0], pair[1]);
  }

  this.miembroCENService.updateMiembro(this.codigo, formData)
    .subscribe((res) => {
      console.log('Miembro actualizado correctamente', res);
    });
}






   onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      console.log('Archivo seleccionado:', file.name);

      const reader = new FileReader();
      reader.onload = () => {
        this.miembroEdit.imagen = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }
}


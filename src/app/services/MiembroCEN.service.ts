import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';


export interface MiembroCEN {
  id: string;
  nombres: string;
  apellidos: string;
  cargo: string;
  frase: string;
  imagen: string;
  orden: number;
}


@Injectable({
  providedIn: 'root'
})
export class MiembroCENService {

   private baseUrl = 'http://localhost:8000/api/miembro'; // en public/

  constructor(private http: HttpClient) {}

  getMiembros(): Observable<MiembroCEN[]> {
    return this.http.get<{ status: number, miembros: MiembroCEN[] }>(this.baseUrl).pipe(
      map(response => response.miembros) // 👈 devolvemos solo el array
    );
  }

  updateMiembro(id: string, formData: FormData) {
    return this.http.post(`${this.baseUrl}/update/${id}`, formData);
  }
}

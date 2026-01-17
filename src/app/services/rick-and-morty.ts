import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Definimos la forma que tiene la respuesta de la API
export interface Personaje {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

@Injectable({
  providedIn: 'root',
})
export class RickAndMorty {
  private apiUrl = 'https://rickandmortyapi.com/api/character';

  // inyectamos HttpClient para poder realizar peticiones
  constructor(private http: HttpClient) { }

  // función para retronar un Observable
  obtenerPersonajes(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}

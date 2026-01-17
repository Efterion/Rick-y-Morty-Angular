import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RickAndMorty, Personaje } from './services/rick-and-morty';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  // Lista para guardar los personajes
  personajes: Personaje[] = [];

  // inyectamos el servicio
  private rickService = inject(RickAndMorty);

  ngOnInit() {
    this.rickService.obtenerPersonajes().subscribe({
      next: (respuesta: any) => {
        this.personajes = respuesta.results;
        console.log('Mi lista de personajes:', this.personajes);
      },
      error: (error) => {
        console.error('Error fatal:', error);
      }
    });
  }
}

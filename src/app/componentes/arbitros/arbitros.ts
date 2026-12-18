import { Component, inject, OnInit, signal } from '@angular/core';
import { Arbitro, ArbitrosService } from '../../servicios/arbitros';

@Component({
  selector: 'app-arbitros',
  imports: [],
  templateUrl: './arbitros.html',
  styleUrl: './arbitros.scss',
})
export class Arbitros implements OnInit{

  private arbitrosService = inject(ArbitrosService);
  arbitros = signal<Arbitro[]>([]);
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.cargarArbitros();
  }

  cargarArbitros() {
    // lógica para cargar los arbitros desde la BD
    this.arbitrosService.obtenerArbitros().subscribe({
      next: (datos) => {
        this.cargando.set(false);
        this.arbitros.set(datos);
      },
      error: (error) => {
        console.log(error);
        this.cargando.set(false);
      }
    })
  }
}

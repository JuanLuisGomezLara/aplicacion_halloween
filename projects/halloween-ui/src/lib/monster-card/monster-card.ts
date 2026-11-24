import { Component, EventEmitter, Input, Output } from '@angular/core';

// Como EstadoAnimal en la guía: un tipo compartido por la librería y la app.
export type TipoMonstruo = 'leyenda' | 'poder' | 'proteccion';

@Component({
  selector: 'lib-monster-card',
  standalone: true,
  imports: [],
  templateUrl: './monster-card.html',
  styleUrl: './monster-card.css',
})
export class MonsterCardComponent {
  // Los datos entran desde la página. La tarjeta no conoce ningún monstruo concreto.
  @Input() imagen = '';
  @Input() titulo = 'Una leyenda por descubrir';
  @Input() texto = '';
  @Input() tipo: TipoMonstruo = 'leyenda';
  @Input() textoBoton = '';
  @Output() botonPulsado = new EventEmitter<string>();

  get textoTipo(): string {
    const etiquetas = { leyenda: 'La leyenda', poder: 'Poderes y presagios', proteccion: 'Protección y refugio' };
    return etiquetas[this.tipo];
  }

  pulsar(): void {
    // La página escucha el título y decide si navegar o mostrar información.
    this.botonPulsado.emit(this.titulo);
  }
}

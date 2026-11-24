import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonContent, AlertController } from '@ionic/angular/standalone';
import { MonsterCardComponent, TipoMonstruo } from 'halloween-ui';
interface Escena {
  titulo: string; imagen: string; texto: string; tipo: TipoMonstruo;
  grupo: 'caminos' | 'simbolos'; detalle: string;
}
@Component({
  selector: 'app-tab3', standalone: true,
  templateUrl: 'tab3.page.html', styleUrl: 'tab3.page.scss',
  imports: [IonHeader, IonToolbar, IonContent, MonsterCardComponent],
})
export class Tab3Page {
  constructor(private alertas: AlertController) {}
  filtro: 'todos' | 'caminos' | 'simbolos' = 'todos';
  escenas: Escena[] = [
    { titulo: 'El sendero sin regreso', imagen: 'assets/img/camino.svg', tipo: 'leyenda', grupo: 'caminos', texto: '«El bosque recuerda los pasos de quienes nunca volvieron».', detalle: 'Un sendero que se pierde bajo la luna. Los caminos solitarios son el escenario de muchos relatos de la Santa Compaña. Ilustración y frase originales para esta aplicación.' },
    { titulo: 'Luces entre la niebla', imagen: 'assets/img/procesion.svg', tipo: 'poder', grupo: 'caminos', texto: '«No cuentes las luces: puede que la última sea la tuya».', detalle: 'Las velas iluminan un cortejo de figuras envueltas en sudarios. Esta escena interpreta visualmente la leyenda: no representa una fotografía ni un lugar real. Frase original.' },
    { titulo: 'La piedra que protege', imagen: 'assets/img/cruceiro.svg', tipo: 'proteccion', grupo: 'simbolos', texto: '«Cuando la noche te encuentre, busca la cruz de piedra».', detalle: 'El cruceiro es un elemento del paisaje y la arquitectura tradicional gallega. Algunas versiones le atribuyen un papel protector ante la procesión. Ilustración y frase originales para esta aplicación.' },
  ];
  get escenasVisibles(): Escena[] { return this.escenas.filter(e => this.filtro === 'todos' || e.grupo === this.filtro); }
  async verEscena(titulo: string): Promise<void> {
    const escena = this.escenas.find(e => e.titulo === titulo);
    if (!escena) return;
    const alerta = await this.alertas.create({ header: escena.titulo, message: escena.detalle, buttons: ['Cerrar'] });
    await alerta.present();
  }
}

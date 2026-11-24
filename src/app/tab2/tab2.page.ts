import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonContent, AlertController } from '@ionic/angular/standalone';
import { MonsterCardComponent, TipoMonstruo } from 'halloween-ui';
interface Leyenda {
  titulo: string; imagen: string; texto: string; tipo: TipoMonstruo; detalle: string;
}
@Component({
  selector: 'app-tab2', standalone: true,
  templateUrl: 'tab2.page.html', styleUrl: 'tab2.page.scss',
  imports: [IonHeader, IonToolbar, IonContent, MonsterCardComponent],
})
export class Tab2Page {
  constructor(private alertas: AlertController) {}
  leyendas: Leyenda[] = [
    {
      titulo: 'Una tradición gallega', imagen: 'assets/img/camino.svg', tipo: 'leyenda',
      texto: 'Transmitida de boca en boca, la leyenda sitúa a las almas en caminos rurales, bosques y aldeas al caer la noche.',
      detalle: 'La Santa Compaña pertenece a la tradición oral gallega. No existe una única versión: cada lugar conserva sus propios detalles. En muchas narraciones, las almas recorren los caminos y su aparición anuncia una muerte. Se presenta aquí como folclore, no como un hecho real.'
    },
    {
      titulo: 'El presagio de las luces', imagen: 'assets/img/procesion.svg', tipo: 'poder',
      texto: 'Según el relato, su aparición anuncia una muerte y quien se cruza con ella puede quedar ligado a la procesión.',
      detalle: 'En algunas versiones, una persona viva encabeza el cortejo y está obligada a regresar cada noche. Puede librarse al entregar los objetos que porta a otra persona. La luz de las velas, el silencio y el olor a cera son señales que aparecen en distintos relatos.'
    },
    {
      titulo: 'El refugio del cruceiro', imagen: 'assets/img/cruceiro.svg', tipo: 'proteccion',
      texto: 'Algunas variantes cuentan que un círculo en el suelo o el amparo de un cruceiro pueden proteger al caminante.',
      detalle: 'Las formas de protección cambian según la versión. Turismo de Galicia recoge trazar un círculo alrededor de uno mismo, tumbarse sin mirar la procesión o refugiarse junto a un cruceiro. Estas creencias hacen el papel de debilidades dentro del relato.'
    },
  ];
  async descubrir(titulo: string): Promise<void> {
    const leyenda = this.leyendas.find(item => item.titulo === titulo);
    if (!leyenda) return;
    const alerta = await this.alertas.create({ header: leyenda.titulo, message: leyenda.detalle, buttons: ['Volver a la historia'] });
    await alerta.present();
  }
}

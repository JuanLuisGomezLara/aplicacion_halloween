# halloween-ui

Autor: Juan Luis Gómez Lara. Versión 1.0.0. Angular 20.

Librería Angular standalone con HTML y CSS propios. No depende de Ionic.

```typescript
import { MonsterCardComponent, TipoMonstruo } from 'halloween-ui';
// Añadir MonsterCardComponent al array imports de la página.
```

```html
<lib-monster-card imagen="assets/img/procesion.svg" titulo="La Santa Compaña"
  texto="Una procesión de almas recorre Galicia." tipo="leyenda"
  textoBoton="Conocer la historia" (botonPulsado)="verHistoria()" />
```

Entradas: imagen, titulo, texto, tipo y textoBoton. Tipos válidos: leyenda, poder, proteccion.
El evento botonPulsado emite el título. La página decide qué acción realizar.
Sin imagen no se dibuja la etiqueta img; sin textoBoton no se dibuja el botón.
Las imágenes las proporciona la app consumidora; no se incluyen en la librería.

Compilar desde la raíz: `npx ng build halloween-ui`.
Empaquetar dentro de dist/halloween-ui: `npm pack`.
Instalar en otra app Angular compatible: `npm install RUTA/halloween-ui-1.0.0.tgz`.

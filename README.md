# La Santa Compaña · Halloween con Ionic

**Autor:** Juan Luis Gómez Lara<br/>
**Asignación:** última cifra del DNI = 8 → La Santa Compaña.<br/>
**Tecnología:** Ionic 8, Angular 20, TypeScript, HTML, SCSS y CSS.

Aplicación creada a partir de la plantilla Tabs de Ionic y adaptada siguiendo «Ionic desde cero: app Refugio con librería de componentes». El contenido y el diseño corresponden a la actividad AE DI_2 de Halloween.

## Abrir y ejecutar

Abre esta carpeta completa en Visual Studio Code. Utiliza una terminal CMD (Command Prompt), como en la guía.

```bat
npm install
npm start
```

Abre http://localhost:8100. `npm start` compila primero halloween-ui y después arranca la app.
Se necesita Node.js compatible con Angular 20 (por ejemplo Node 24 LTS). No hace falta Android Studio.

Para trabajar exactamente con las dos terminales de la guía:

```bat
REM Terminal 1: esperar a que finalice la primera compilación
npx ng build halloween-ui --watch
```

```bat
REM Terminal 2: desde esta misma carpeta
ionic serve
```

## Correspondencia con la guía

| Guía Refugio | Este proyecto |
|---|---|
| refugio-app | halloween-santa-compana |
| Inicio / Animales / Contacto | Inicio / Historia / Galería |
| refugio-ui | halloween-ui |
| AnimalCard | MonsterCardComponent |
| nombre, foto, descripcion | titulo, imagen, texto |
| EstadoAnimal | TipoMonstruo: leyenda, poder, proteccion |
| textoBoton y botonPulsado | Mismas entradas y evento |
| @for para animales | @for para relatos y escenas |

Se usa Angular 20 como referencia de la guía: los archivos de la tarjeta son monster-card.ts, monster-card.html y monster-card.css. El nombre de la clase se mantiene como MonsterCardComponent para coincidir con el enunciado.

## Recorrido por el código

1. `src/app/tabs/`: tres botones con iconos registrados con addIcons y sus rutas.
2. `src/app/tab1/`: tarjeta principal. El evento de su botón navega a Historia.
3. `src/app/tab2/`: array tipado y @for. Tres tarjetas con contenido y colores distintos. Al pulsar, cada una abre su relato.
4. `src/app/tab3/`: galería de ilustraciones, filtros y detalles.
5. `projects/halloween-ui/src/lib/monster-card/`: tarjeta propia con HTML y CSS, sin ion-card ni dependencias de Ionic.
6. `projects/halloween-ui/src/public-api.ts`: exporta el componente y el tipo compartido.
7. `tsconfig.json`: el alias halloween-ui apunta a dist/halloween-ui, la librería compilada.

### Entradas y salidas

`@Input()` permite que las páginas entreguen imagen, título, texto, tipo y etiqueta del botón.
`@Output() botonPulsado` emite el título hacia la página. La tarjeta no contiene rutas ni conoce el contenido de La Santa Compaña, así puede reutilizarse en otras apps.
`@if` oculta la imagen y el botón cuando sus entradas están vacías. `@for` repite la tarjeta y usa el título como identificador estable.

## Compilar, empaquetar y comprobar

```bat
npm run build
npm run pack:lib
npm run test:e2e
```

Las pruebas de navegador necesitan Google Chrome instalado. Comprueban navegación, evento del botón, contenido de los avisos, filtros, imágenes y ajuste móvil. Guardan capturas reales en entrega/capturas/.

El equivalente manual del empaquetado en CMD es:

```bat
npx ng build halloween-ui
cd dist\halloween-ui
npm pack
mkdir ..\..\paquete
move halloween-ui-1.0.0.tgz ..\..\paquete\
cd ..\..
```

El paquete final está en `paquete/halloween-ui-1.0.0.tgz`. No hay que publicarlo en npm para esta actividad.

## GitHub y entrega

Repositorio de destino: https://github.com/JuanLuisGomezLara/aplicacion_halloween

El código incluye src/, projects/, paquete/, package-lock.json y documentación.
node_modules/, dist/ y www/ se excluyen porque se regeneran.
Las capturas reales están en entrega/capturas/. El informe de apoyo está en entrega/Informe_Santa_Compana.pdf.

Para actualizar el repositorio después de modificar el código:

```bat
git add .
git commit -m "Actualizar la aplicación"
git push
```

Para ejecutar una copia recién descargada:

```bat
npm ci
npm start
```

El formato definitivo del informe debe ajustarse a Normas_Formato_Informe_Tarea.pdf del aula virtual. Ese documento no se ha facilitado, por lo que el informe de apoyo no presupone su formato.

## Decisiones de diseño (6 líneas)

El verde oscuro y los tonos de niebla evocan los bosques gallegos por la noche.<br/>
El dorado recuerda la luz de las velas y señala los elementos interactivos.<br/>
Los títulos usan una tipografía serif y el contenido una sans serif legible.<br/>
La tarjeta combina bordes, sombra y un efecto al pulsar para dar identidad propia.<br/>
Sus variantes de color distinguen leyendas, poderes y formas de protección.<br/>
Las entradas y el evento permiten reutilizarla sin duplicar su diseño ni su lógica.

## Fuentes y recursos

- Turismo de Galicia: https://blog.turismo.gal/tunica-canticos-y-rezos-terror-en-torno-a-la-santa-compana/
- Turismo Rías Baixas: https://www.turismoriasbaixas.com/es/inspirate/mitos-y-leyendas
- Ilustraciones SVG y frases de terror originales, creadas para el proyecto con asistencia de IA. Están guardadas localmente en src/assets/img/ y no necesitan conexión.
- Iconos: Ionicons (licencia MIT).
- Fuentes de sistema: Segoe UI, Arial y Georgia; no se descargan fuentes externas.

Se explica la Santa Compaña como leyenda con variantes, no como un hecho real. La relación visual con Halloween es una adaptación temática para la actividad.

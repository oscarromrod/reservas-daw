# Reservas DAW

Proyecto de ejemplo para calcular el importe de una reserva a partir del
número de plazas y del precio de cada una.

## Requisitos

- Node.js 22 o superior
- npm

## Instalación y uso

Instala las dependencias con el archivo de bloqueo:

```bash
npm ci
```

La función `total(plazas, precio)` está en `precio.js`. Por ejemplo:

```js
import { total } from './precio.js';

console.log(total(2, 5)); // 10
```

## Pruebas

Ejecuta las pruebas automatizadas con:

```bash
npm test
```

## Documentación HTML

Los comentarios JSDoc de `precio.js` sirven para generar la documentación
HTML. Ejecuta:

```bash
npm run docs
```

Abre `docs-api/index.html` en el navegador. La carpeta `docs-api/` se genera
localmente y está excluida de Git; puedes regenerarla cuando cambie el código.

# angular-routing

Portal educativo para practicar Angular Router (Angular 19).

## Ejecutar

    npm install
    npm start

Esquema de rutas: `docs/rutas.excalidraw` (abrir en https://excalidraw.com).

## Respuestas teóricas

**`routerLink="materiales"` frente a `routerLink="/materiales"`**
Sin barra es relativo a la ruta actual: dentro de Aula lleva a `/aula/materiales`. Con barra es absoluto desde la raíz: lleva a `/materiales`, que no existe y muestra la página no encontrada.

**`snapshot.paramMap` frente a `paramMap`**
`snapshot.paramMap` es una foto de los parámetros al crear el componente. `paramMap` es un observable que emite cada vez que cambian. Si Angular reutiliza el componente (de `/materiales/1` a `/materiales/7`), el snapshot leído al principio se queda en 1 y el observable pasa a 7.

**Sustituir, combinar y conservar parámetros de consulta**
- Por defecto se sustituyen: solo quedan los de `queryParams`.
- `merge` combina los actuales con los nuevos; si se repite una clave, gana el nuevo.
- `preserve` conserva los actuales e ignora los nuevos.

**Qué devuelve `import()` y en qué se diferencia de una importación estática**
Devuelve una promesa que se resuelve con el módulo. El empaquetador separa ese código en un fichero aparte (chunk) que se descarga cuando hace falta. La importación estática se resuelve al compilar y el código se carga desde el principio.

**`component` frente a `loadComponent`**
`component` recibe la clase ya importada. `loadComponent` recibe una función que la importa al visitar la ruta por primera vez.

**Qué archivo define cada nivel**
`app.routes.ts` define las rutas de primer nivel. `pages/aula/aula.routes.ts` define la raíz de Aula y sus rutas hijas.

**Qué se ve en Network**
Al entrar por primera vez en Ayuda, en Aula y en Avisos se descarga JavaScript nuevo. Al volver a visitarlas no se vuelve a pedir, mientras no se recargue la página.

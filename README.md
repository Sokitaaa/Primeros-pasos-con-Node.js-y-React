# Actividad: Primeros Pasos con Node.js y React

**Materia:** Programación III — UTN Haedo
**Alumno:** Acosta Tomas Lautaro 

## Informe

### ¿Para qué sirve el archivo package.json?

Es el archivo de configuración del proyecto Node. Guarda el nombre y la versión del proyecto, la lista de dependencias (las librerías que usa, como React), y los scripts que se pueden ejecutar (por ejemplo `npm run dev` para levantar el servidor). Como las dependencias quedan anotadas ahí, no hace falta subir la carpeta `node_modules`: cualquiera que clone el proyecto la reconstruye con `npm install`.

### ¿Qué diferencia notamos entre ejecutar un archivo con Node.js y levantar el servidor de React?

Cuando ejecutás `node app.js`, Node corre el archivo una sola vez, de arriba a abajo, muestra lo que tenga que mostrar en la consola y termina. En cambio, `npm run dev` levanta un servidor de desarrollo que queda corriendo: sirve la app en una dirección local, se queda escuchando cambios y refresca el navegador solo cada vez que guardás un archivo (Hot Module Replacement). Uno es una ejecución puntual que termina enseguida; el otro es un proceso que se queda activo sirviendo la aplicación.
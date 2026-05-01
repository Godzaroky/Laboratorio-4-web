**Error 1** 
**Ubicacion:** Linea 7 del archivo original
**Tipo de error:** [Sintaxis]
**Que estaba mal:** [Nunca se cerro el parentesis en la funcion de http.createServer().]

**Error 2**
**Ubicacion:** Linea 34
**Tipo de error:** [Sintaxis]
**Que estaba mal:** [Nunca se cerro el parentesis en la funcion de server.listen().]

**Porque funciona ahora:** http.createServer() y server.listen() son llamadas a funciones que reciben un callback como argumento. La sintaxis correcta para cerrar tanto el cuerpo de la función } como la llamada a la función ) es }). Sin el ), JavaScript no puede determinar dónde termina la expresión y lanza un SyntaxError antes de ejecutar cualquier línea.

**Error 3**
**Ubicacion:** linea 15
**Tipo de error:** [Sintaxis]
**Que estaba mal:** [El application-json no es con guion, es con /]
**Porque funciona ahora:** El navegador y los clientes HTTP usan el encabezado Content-Type para saber cómo interpretar el cuerpo de la respuesta. La barra / es parte del estándar MIME type con formato tipo/subtipo. Al escribirlo correctamente, el cliente sabe que debe parsear la respuesta como JSON.

**Error 4**
**Ubicacion:** linea 28
**Tipo de error** [Error Logico]
**Que estaba mal:** [El puerto deberia ser 404 no 200.]
**Porque funciona ahora:** El protocolo HTTP define códigos de estado con significados específicos. 200 significa "todo salió bien", mientras que 404 significa "el recurso no existe". Al devolver 404, el cliente sabe que debe manejar esa respuesta como un error y no como una respuesta válida, lo cual es importante para navegadores, APIs y herramientas como Postman.

**Error 5**
**Ubicacion:** [Error logico]
**Que estaba mal:** [Hace falta un await antes de fs.readFile()]
**Porque funciona ahora:** fs.readFile es una función asíncrona que devuelve una Promise. Sin await, la variable texto guarda la Promise sin resolver, y JSON.stringify la convierte en {}. Al agregar await, Node.js pausa la ejecución hasta que el archivo termina de leerse y texto recibe el contenido real del archivo como string.
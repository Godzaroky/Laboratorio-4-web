# 🎮 Pokédex API — Laboratorio #4

API REST funcional construida con **Node.js** y **Express** para gestionar una Pokédex personal.

## Tecnologías

- Node.js (ES Modules)
- Express 4.x

## Instalación

```bash
npm install
```

## Ejecutar el servidor

```bash
node api/index.js
```

El servidor estará disponible en `http://localhost:3000`.

---

## Endpoints

### Informativos

| Método | Ruta         | Descripción                            |
|--------|--------------|----------------------------------------|
| GET    | `/`          | Documentación HTML de todos los endpoints |
| GET    | `/info`      | JSON con mensaje, curso, tecnología y versión |
| GET    | `/saludo`    | Texto plano con saludo personalizado   |
| GET    | `/api/status`| Estado del servidor con timestamp      |

### CRUD — Pokémon

| Método | Ruta                  | Descripción                                 |
|--------|-----------------------|---------------------------------------------|
| GET    | `/api/pokemon`        | Obtener todos los pokémon                   |
| GET    | `/api/pokemon?tipo=fuego` | Filtrar por tipo                        |
| GET    | `/api/pokemon?region=Kanto` | Filtrar por región                    |
| GET    | `/api/pokemon/:id`    | Obtener un pokémon por ID                   |
| POST   | `/api/pokemon`        | Crear un nuevo pokémon                      |
| PUT    | `/api/pokemon/:id`    | Reemplazar completamente un pokémon         |
| PATCH  | `/api/pokemon/:id`    | Actualizar parcialmente un pokémon          |
| DELETE | `/api/pokemon/:id`    | Eliminar un pokémon                         |

### Ruta 404

Cualquier ruta no definida responde con `status 404` y el siguiente JSON:

```json
{
  "error": "Ruta no encontrada",
  "ruta": "/ruta-que-no-existe",
  "metodo": "GET",
  "sugerencia": "Visita / para ver los endpoints disponibles"
}
```

---

## Estructura del recurso `pokemon`

```json
{
  "id": "uuid-generado-automáticamente",
  "nombre": "Pikachu",
  "tipo": "eléctrico",
  "nivel": 10,
  "hp": 35,
  "ataques": ["impactrueno", "rayo", "gruñido"],
  "region": "Kanto"
}
```

Todos los campos (excepto `id`) son **obligatorios** al crear con POST o reemplazar con PUT.

---

## Formato de respuestas

**Éxito:**
```json
{ "ok": true, "data": { ... } }
```

**Error:**
```json
{ "ok": false, "error": "Mensaje descriptivo" }
```

---

## Códigos HTTP utilizados

| Código | Significado             | Cuándo se usa                        |
|--------|-------------------------|--------------------------------------|
| 200    | OK                      | Respuesta exitosa (GET, PUT, PATCH, DELETE) |
| 201    | Created                 | Pokémon creado exitosamente (POST)   |
| 400    | Bad Request             | Faltan campos obligatorios           |
| 404    | Not Found               | Pokémon o ruta no encontrada         |
| 500    | Internal Server Error   | Error inesperado del servidor        |

---

## Ejemplos de uso con curl

```bash
# Obtener todos
curl http://localhost:3000/api/pokemon

# Filtrar por tipo
curl http://localhost:3000/api/pokemon?tipo=fuego

# Crear pokémon
curl -X POST http://localhost:3000/api/pokemon \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Eevee","tipo":"normal","nivel":12,"hp":55,"ataques":["placaje","gruñido"],"region":"Kanto"}'

# Actualizar parcialmente
curl -X PATCH http://localhost:3000/api/pokemon/<id> \
  -H "Content-Type: application/json" \
  -d '{"nivel": 20}'

# Eliminar
curl -X DELETE http://localhost:3000/api/pokemon/<id>
```

---

## Estructura del proyecto

```
laboratorio-4/
├── api/
│   └── index.js          ← API con Express (Parte 2)
├── servidor-malo.js       ← Archivo original con errores
├── servidor-corregido.js  ← Versión corregida
├── datos.json             ← Datos para el servidor HTTP nativo
├── package.json
├── SOLUCION.md            ← Documentación de errores (Parte 1)
├── PRUEBAS.md             ← Evidencia de pruebas con Postman
├── screenshots/           ← Capturas de pantalla
└── README.md
```

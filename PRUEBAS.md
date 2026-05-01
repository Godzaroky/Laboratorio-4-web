# PRUEBAS.md — Evidencia de Pruebas con Postman

## Configuración

- **Base URL:** `http://localhost:3000`
- **Herramienta:** Postman

---

## Rutas Informativas

### GET /
- **Descripción:** Retorna documentación HTML
- **Status esperado:** 200


### GET /info
- **Descripción:** Información general de la API
- **Status esperado:** 200
- **Respuesta esperada:**
```json
{
  "ok": true,
  "data": {
    "mensaje": "Bienvenido a la Pokédex API",
    "curso": "Sistemas y Tecnologías Web",
    "tecnologia": "Node.js + Express",
    "version": "1.0.0"
  }
}
```

### GET /saludo
- **Descripción:** Retorna texto plano
- **Status esperado:** 200


### GET /api/status
- **Descripción:** Estado del servidor
- **Status esperado:** 200

---

## CRUD — Pokémon

### GET /api/pokemon
- **Descripción:** Obtener todos los pokémon
- **Status esperado:** 200


### GET /api/pokemon?tipo=fuego
- **Descripción:** Filtrar por tipo "fuego"
- **Status esperado:** 200

### GET /api/pokemon/:id
- **Descripción:** Obtener uno por ID
- **Status esperado:** 200 (id válido) / 404 (id inválido)

### POST /api/pokemon
- **Body:**
```json
{
  "nombre": "Eevee",
  "tipo": "normal",
  "nivel": 12,
  "hp": 55,
  "ataques": ["placaje", "gruñido", "ojitos tiernos"],
  "region": "Kanto"
}
```
- **Status esperado:** 201

### POST /api/pokemon — Validación de campos faltantes
- **Body:** `{ "nombre": "Mewtwo" }` (sin otros campos)
- **Status esperado:** 400


### PUT /api/pokemon/:id
- **Descripción:** Reemplaza todo el objeto
- **Status esperado:** 200


### PATCH /api/pokemon/:id
- **Body:** `{ "nivel": 50 }`
- **Descripción:** Solo actualiza el nivel
- **Status esperado:** 200


### DELETE /api/pokemon/:id
- **Status esperado:** 200


---

## Ruta 404

### GET /ruta-inexistente
- **Status esperado:** 404
- **Respuesta esperada:**
```json
{
  "error": "Ruta no encontrada",
  "ruta": "/ruta-inexistente",
  "metodo": "GET",
  "sugerencia": "Visita / para ver los endpoints disponibles"
}
```
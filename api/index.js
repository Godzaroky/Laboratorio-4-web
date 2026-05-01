import express from "express";

const app = express();
const PORT = 3000;

// Middleware para parsear JSON en el body
app.use(express.json());

// ─────────────────────────────────────────
// DATOS INICIALES — Pokédex
// ─────────────────────────────────────────
let pokemon = [
  {
    id: crypto.randomUUID(),
    nombre: "Bulbasaur",
    tipo: "planta",
    nivel: 5,
    hp: 45,
    ataques: ["placaje", "látigo cepa", "drenadoras"],
    region: "Kanto",
  },
  {
    id: crypto.randomUUID(),
    nombre: "Charmander",
    tipo: "fuego",
    nivel: 5,
    hp: 39,
    ataques: ["arañazo", "ascuas", "gruñido"],
    region: "Kanto",
  },
  {
    id: crypto.randomUUID(),
    nombre: "Squirtle",
    tipo: "agua",
    nivel: 5,
    hp: 44,
    ataques: ["placaje", "pistola agua", "refugio"],
    region: "Kanto",
  },
  {
    id: crypto.randomUUID(),
    nombre: "Pikachu",
    tipo: "eléctrico",
    nivel: 10,
    hp: 35,
    ataques: ["impactrueno", "rayo", "gruñido", "ataque rápido"],
    region: "Kanto",
  },
  {
    id: crypto.randomUUID(),
    nombre: "Gengar",
    tipo: "fantasma",
    nivel: 25,
    hp: 60,
    ataques: ["bola sombra", "lengüetazo", "maldición"],
    region: "Kanto",
  },
];

// Campos obligatorios para crear un pokémon
const CAMPOS_OBLIGATORIOS = ["nombre", "tipo", "nivel", "hp", "ataques", "region"];

// ─────────────────────────────────────────
// RUTAS INFORMATIVAS
// ─────────────────────────────────────────

// GET / — Documentación HTML de todos los endpoints
app.get("/", (req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Pokédex API</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 0 20px; background: #f5f5f5; }
        h1 { color: #e63946; }
        h2 { color: #457b9d; border-bottom: 2px solid #457b9d; padding-bottom: 5px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; background: white; }
        th { background: #457b9d; color: white; padding: 10px; text-align: left; }
        td { padding: 10px; border-bottom: 1px solid #ddd; }
        .method { font-weight: bold; font-family: monospace; padding: 3px 8px; border-radius: 4px; }
        .get { background: #d4edda; color: #155724; }
        .post { background: #cce5ff; color: #004085; }
        .put { background: #fff3cd; color: #856404; }
        .patch { background: #f8d7da; color: #721c24; }
        .delete { background: #f5c6cb; color: #721c24; }
        code { background: #eee; padding: 2px 6px; border-radius: 3px; font-family: monospace; }
      </style>
    </head>
    <body>
      <h1>🎮 Pokédex API</h1>
      <p>API REST para gestionar una Pokédex personal. Construida con Node.js y Express.</p>

      <h2>Rutas Informativas</h2>
      <table>
        <tr><th>Método</th><th>Ruta</th><th>Descripción</th></tr>
        <tr><td><span class="method get">GET</span></td><td><code>/</code></td><td>Esta documentación</td></tr>
        <tr><td><span class="method get">GET</span></td><td><code>/info</code></td><td>Información general de la API</td></tr>
        <tr><td><span class="method get">GET</span></td><td><code>/saludo</code></td><td>Saludo personalizado</td></tr>
        <tr><td><span class="method get">GET</span></td><td><code>/api/status</code></td><td>Estado del servidor</td></tr>
      </table>

      <h2>Rutas CRUD — <code>/api/pokemon</code></h2>
      <table>
        <tr><th>Método</th><th>Ruta</th><th>Descripción</th></tr>
        <tr><td><span class="method get">GET</span></td><td><code>/api/pokemon</code></td><td>Obtener todos los pokémon (filtrar por <code>?tipo=fuego</code> o <code>?region=Kanto</code>)</td></tr>
        <tr><td><span class="method get">GET</span></td><td><code>/api/pokemon/:id</code></td><td>Obtener un pokémon por ID</td></tr>
        <tr><td><span class="method post">POST</span></td><td><code>/api/pokemon</code></td><td>Crear un nuevo pokémon</td></tr>
        <tr><td><span class="method put">PUT</span></td><td><code>/api/pokemon/:id</code></td><td>Reemplazar completamente un pokémon</td></tr>
        <tr><td><span class="method patch">PATCH</span></td><td><code>/api/pokemon/:id</code></td><td>Actualizar parcialmente un pokémon</td></tr>
        <tr><td><span class="method delete">DELETE</span></td><td><code>/api/pokemon/:id</code></td><td>Eliminar un pokémon</td></tr>
      </table>

      <h2>Campos del recurso <code>pokemon</code></h2>
      <table>
        <tr><th>Campo</th><th>Tipo</th><th>Obligatorio</th></tr>
        <tr><td><code>nombre</code></td><td>string</td><td>✅</td></tr>
        <tr><td><code>tipo</code></td><td>string (fuego, agua, planta, eléctrico…)</td><td>✅</td></tr>
        <tr><td><code>nivel</code></td><td>number</td><td>✅</td></tr>
        <tr><td><code>hp</code></td><td>number</td><td>✅</td></tr>
        <tr><td><code>ataques</code></td><td>array de strings</td><td>✅</td></tr>
        <tr><td><code>region</code></td><td>string</td><td>✅</td></tr>
      </table>
    </body>
    </html>
  `);
});

// GET /info — Información general de la API
app.get("/info", (req, res) => {
  res.status(200).json({
    ok: true,
    data: {
      mensaje: "Bienvenido a la Pokédex API",
      curso: "Sistemas y Tecnologías Web",
      tecnologia: "Node.js + Express",
      version: "1.0.0",
    },
  });
});

// GET /saludo — Saludo personalizado
app.get("/saludo", (req, res) => {
  res.setHeader("Content-Type", "text/plain");
  res.status(200).send("¡Hola, Entrenador! Bienvenido a la Pokédex API 🎮");
});

// GET /api/status — Estado del servidor
app.get("/api/status", (req, res) => {
  res.status(200).json({
    ok: true,
    data: {
      ok: true,
      status: "online",
      puerto: PORT,
      timestamp: new Date().toISOString(),
    },
  });
});

// ─────────────────────────────────────────
// RUTAS CRUD
// ─────────────────────────────────────────

// GET /api/pokemon — Obtener todos (con filtrado opcional por query params)
app.get("/api/pokemon", (req, res) => {
  const { tipo, region } = req.query;
  let resultado = pokemon;

  if (tipo) {
    resultado = resultado.filter(
      (p) => p.tipo.toLowerCase() === tipo.toLowerCase()
    );
  }

  if (region) {
    resultado = resultado.filter(
      (p) => p.region.toLowerCase() === region.toLowerCase()
    );
  }

  res.status(200).json({ ok: true, data: resultado });
});

// GET /api/pokemon/:id — Obtener un pokémon por ID
app.get("/api/pokemon/:id", (req, res) => {
  const poke = pokemon.find((p) => p.id === req.params.id);

  if (!poke) {
    return res.status(404).json({
      ok: false,
      error: `No se encontró ningún pokémon con id "${req.params.id}"`,
    });
  }

  res.status(200).json({ ok: true, data: poke });
});

// POST /api/pokemon — Crear un nuevo pokémon
app.post("/api/pokemon", (req, res) => {
  const body = req.body;

  // Validación: verificar campos obligatorios
  const faltantes = CAMPOS_OBLIGATORIOS.filter((campo) => body[campo] === undefined);

  if (faltantes.length > 0) {
    return res.status(400).json({
      ok: false,
      error: `Faltan los siguientes campos obligatorios: ${faltantes.join(", ")}`,
    });
  }

  const nuevoPokemon = {
    id: crypto.randomUUID(),
    nombre: body.nombre,
    tipo: body.tipo,
    nivel: body.nivel,
    hp: body.hp,
    ataques: body.ataques,
    region: body.region,
  };

  pokemon.push(nuevoPokemon);
  res.status(201).json({ ok: true, data: nuevoPokemon });
});

// PUT /api/pokemon/:id — Reemplazar completamente un pokémon
app.put("/api/pokemon/:id", (req, res) => {
  const index = pokemon.findIndex((p) => p.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      ok: false,
      error: `No se encontró ningún pokémon con id "${req.params.id}"`,
    });
  }

  const body = req.body;

  // Validar campos obligatorios (PUT reemplaza todo, todos son requeridos)
  const faltantes = CAMPOS_OBLIGATORIOS.filter((campo) => body[campo] === undefined);

  if (faltantes.length > 0) {
    return res.status(400).json({
      ok: false,
      error: `Para un reemplazo completo (PUT) se necesitan todos los campos. Faltan: ${faltantes.join(", ")}`,
    });
  }

  const pokemonActualizado = {
    id: req.params.id, // conservar el ID original
    nombre: body.nombre,
    tipo: body.tipo,
    nivel: body.nivel,
    hp: body.hp,
    ataques: body.ataques,
    region: body.region,
  };

  pokemon[index] = pokemonActualizado;
  res.status(200).json({ ok: true, data: pokemonActualizado });
});

// PATCH /api/pokemon/:id — Actualizar parcialmente un pokémon
app.patch("/api/pokemon/:id", (req, res) => {
  const index = pokemon.findIndex((p) => p.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      ok: false,
      error: `No se encontró ningún pokémon con id "${req.params.id}"`,
    });
  }

  // PATCH solo mezcla los campos enviados con los existentes
  const pokemonActualizado = {
    ...pokemon[index],
    ...req.body,
    id: req.params.id, // el ID nunca se puede cambiar
  };

  pokemon[index] = pokemonActualizado;
  res.status(200).json({ ok: true, data: pokemonActualizado });
});

// DELETE /api/pokemon/:id — Eliminar un pokémon
app.delete("/api/pokemon/:id", (req, res) => {
  const index = pokemon.findIndex((p) => p.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      ok: false,
      error: `No se encontró ningún pokémon con id "${req.params.id}"`,
    });
  }

  const eliminado = pokemon.splice(index, 1)[0];
  res.status(200).json({
    ok: true,
    data: eliminado,
    mensaje: `Pokémon "${eliminado.nombre}" eliminado correctamente`,
  });
});

// ─────────────────────────────────────────
// RUTA 404 — debe ir AL FINAL
// ─────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    ruta: req.originalUrl,
    metodo: req.method,
    sugerencia: "Visita / para ver los endpoints disponibles",
  });
});

// ─────────────────────────────────────────
// INICIAR SERVIDOR
// ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Pokédex API corriendo en http://localhost:${PORT}`);
  console.log(`📖 Documentación disponible en http://localhost:${PORT}/`);
});

export default app;

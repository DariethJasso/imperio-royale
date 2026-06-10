-- Migración: Crear tabla de guías
-- Fecha: 2026-06-09

-- Crear tabla guides
CREATE TABLE IF NOT EXISTS "imperio_royale"."guides" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "title" VARCHAR(255) NOT NULL,
  "description" TEXT NOT NULL,
  "image" TEXT NOT NULL,
  "difficulty" VARCHAR(50) DEFAULT 'Intermedio' NOT NULL,
  "content" TEXT NOT NULL,
  "duration" VARCHAR(20) DEFAULT '10 min' NOT NULL,
  "steps" INTEGER DEFAULT 5 NOT NULL,
  "author_id" UUID REFERENCES "imperio_royale"."users"("id") ON DELETE SET NULL,
  "created_at" TIMESTAMP DEFAULT NOW() NOT NULL,
  "updated_at" TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Trigger para actualizar updated_at automáticamente
DROP TRIGGER IF EXISTS update_guides_updated_at ON "imperio_royale"."guides";
CREATE TRIGGER update_guides_updated_at
  BEFORE UPDATE ON "imperio_royale"."guides"
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Datos de ejemplo
INSERT INTO "imperio_royale"."guides" ("title", "description", "image", "difficulty", "content", "duration", "steps")
VALUES 
  (
    'Cómo Defender en Clash Royale como un Profesional',
    'Aprende las mejores técnicas de defensa para proteger tus torres y contraatacar efectivamente.',
    'https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg',
    'Intermedio',
    '<h2>Conceptos Clave de Defensa</h2><ul><li><strong>No tomes decisiones sin conocer las cartas del oponente:</strong> Observa las primeras jugadas antes de comprometer elixir.</li><li><strong>Mantén el nivel elixir:</strong> Intenta siempre tener elixir disponible para defenderte de ataques sorpresa.</li><li><strong>Activación de la torre del rey:</strong> Usa cartas como el Tronco o Flechas para activar tu torre central y obtener ventaja defensiva.</li></ul><h2>Consejos que Puedes Tomar</h2><ul><li><strong>Practica el kiting:</strong> Atrae tropas enemigas hacia el centro para que ambas torres las ataquen.</li><li><strong>Usa edificios defensivos:</strong> Tesla, Cañón e Infierno son excelentes para detener tanques.</li><li><strong>Aprende los contadores:</strong> Conoce qué cartas son efectivas contra cada tipo de tropa.</li><li><strong>No gastes todo tu elixir:</strong> Siempre mantén al menos 3-4 de elixir para emergencias.</li></ul>',
    '8 min',
    4
  ),
  (
    'Mazos Meta para Subir Copas Rápidamente',
    'Descubre los mejores mazos del meta actual y cómo usarlos para escalar en el ranking.',
    'https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp',
    'Avanzado',
    '<h2>Mazos Más Efectivos del Meta</h2><ul><li><strong>Hog Cycle 2.6:</strong> Mazo rápido y versátil, ideal para ciclar cartas y presionar constantemente.</li><li><strong>Golem Beatdown:</strong> Mazo pesado que busca abrumar al oponente con tanques y tropas de apoyo.</li><li><strong>X-Bow Siege:</strong> Controla el campo con edificios y defiende mientras atacas desde lejos.</li></ul><h2>Consejos para Maximizar tu Rendimiento</h2><ul><li><strong>Conoce tu win condition:</strong> Identifica cuál es tu carta principal de ataque y protégela.</li><li><strong>Adapta tu estrategia:</strong> Cambia tu estilo según el mazo del oponente.</li><li><strong>Practica en desafíos:</strong> Antes de usar un mazo nuevo en ladder, pruébalo en desafíos.</li><li><strong>Gestiona el elixir:</strong> No hagas jugadas innecesarias, cada punto de elixir cuenta.</li></ul>',
    '12 min',
    6
  ),
  (
    'Estrategias de Rush para Ganar en Menos de 1 Minuto',
    'Aprende técnicas de rush agresivo para tomar por sorpresa a tus oponentes y ganar rápidamente.',
    'https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg',
    'Principiante',
    '<h2>Fundamentos del Rush</h2><ul><li><strong>Ataca desde el inicio:</strong> No esperes, presiona desde el primer segundo del juego.</li><li><strong>Usa cartas rápidas:</strong> Duendes, Montapuercos, Barril de Duendes son ideales para rush.</li><li><strong>Predice los hechizos:</strong> Si sabes que tu oponente tiene Tronco, coloca tus tropas estratégicamente.</li></ul><h2>Consejos para Rush Efectivo</h2><ul><li><strong>Combina tropas:</strong> Nunca ataques con una sola carta, siempre apoya tus tropas.</li><li><strong>Aprovecha el doble elixir:</strong> En los últimos 60 segundos, el rush es devastador.</li><li><strong>No te quedes sin defensa:</strong> Aunque ataques agresivamente, guarda elixir para defenderte.</li><li><strong>Sorprende al oponente:</strong> Cambia de carril inesperadamente para confundir.</li></ul>',
    '6 min',
    3
  )
ON CONFLICT DO NOTHING;

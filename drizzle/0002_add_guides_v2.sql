-- Migración: Crear tabla de guías (versión 2 - con arrays JSON)
-- Fecha: 2026-06-09

-- Eliminar tabla anterior si existe
DROP TABLE IF EXISTS "imperio_royale"."guides" CASCADE;

-- Crear tabla guides con nuevo esquema
CREATE TABLE "imperio_royale"."guides" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "title" VARCHAR(255) NOT NULL,
  "description" TEXT NOT NULL,
  "image" TEXT NOT NULL,
  "difficulty" VARCHAR(50) DEFAULT 'Intermedio' NOT NULL,
  "key_points" TEXT NOT NULL, -- JSON array de conceptos clave
  "tips" TEXT NOT NULL, -- JSON array de consejos
  "duration" VARCHAR(20) DEFAULT '10 min' NOT NULL,
  "steps_count" INTEGER DEFAULT 3 NOT NULL,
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
INSERT INTO "imperio_royale"."guides" ("title", "description", "image", "difficulty", "key_points", "tips", "duration", "steps_count")
VALUES 
  (
    'Cómo Defender en Clash Royale como un Profesional',
    'Aprende las mejores técnicas de defensa para proteger tus torres y contraatacar efectivamente.',
    'https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg',
    'Intermedio',
    '[
      "No tomes decisiones sin conocer las cartas del oponente: Observa las primeras jugadas antes de comprometer elixir.",
      "Mantén el nivel elixir: Intenta siempre tener elixir disponible para defenderte de ataques sorpresa.",
      "Activación de la torre del rey: Usa cartas como el Tronco o Flechas para activar tu torre central y obtener ventaja defensiva.",
      "Posicionamiento estratégico: Coloca tropas en el centro para que ambas torres ataquen."
    ]',
    '[
      "Practica el kiting: Atrae tropas enemigas hacia el centro para que ambas torres las ataquen.",
      "Usa edificios defensivos: Tesla, Cañón e Infierno son excelentes para detener tanques.",
      "Aprende los contadores: Conoce qué cartas son efectivas contra cada tipo de tropa.",
      "No gastes todo tu elixir: Siempre mantén al menos 3-4 de elixir para emergencias."
    ]',
    '8 min',
    4
  ),
  (
    'Mazos Meta para Subir Copas Rápidamente',
    'Descubre los mejores mazos del meta actual y cómo usarlos para escalar en el ranking.',
    'https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp',
    'Avanzado',
    '[
      "Hog Cycle 2.6: Mazo rápido y versátil, ideal para ciclar cartas y presionar constantemente.",
      "Golem Beatdown: Mazo pesado que busca abrumar al oponente con tanques y tropas de apoyo.",
      "X-Bow Siege: Controla el campo con edificios y defiende mientras atacas desde lejos.",
      "Logbait: Mazo de cebo que obliga al oponente a gastar hechizos."
    ]',
    '[
      "Conoce tu win condition: Identifica cuál es tu carta principal de ataque y protégela.",
      "Adapta tu estrategia: Cambia tu estilo según el mazo del oponente.",
      "Practica en desafíos: Antes de usar un mazo nuevo en ladder, pruébalo en desafíos.",
      "Gestiona el elixir: No hagas jugadas innecesarias, cada punto de elixir cuenta.",
      "Estudia replays: Analiza tus partidas para mejorar."
    ]',
    '12 min',
    5
  ),
  (
    'Estrategias de Rush para Ganar en Menos de 1 Minuto',
    'Aprende técnicas de rush agresivo para tomar por sorpresa a tus oponentes y ganar rápidamente.',
    'https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg',
    'Principiante',
    '[
      "Ataca desde el inicio: No esperes, presiona desde el primer segundo del juego.",
      "Usa cartas rápidas: Duendes, Montapuercos, Barril de Duendes son ideales para rush.",
      "Predice los hechizos: Si sabes que tu oponente tiene Tronco, coloca tus tropas estratégicamente."
    ]',
    '[
      "Combina tropas: Nunca ataques con una sola carta, siempre apoya tus tropas.",
      "Aprovecha el doble elixir: En los últimos 60 segundos, el rush es devastador.",
      "No te quedes sin defensa: Aunque ataques agresivamente, guarda elixir para defenderte.",
      "Sorprende al oponente: Cambia de carril inesperadamente para confundir."
    ]',
    '6 min',
    3
  )
ON CONFLICT DO NOTHING;

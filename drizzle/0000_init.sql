-- ============================================
-- IMPERIO ROYALE - DRIZZLE ORM MIGRATION
-- ============================================

-- Crear schema imperio_royale
CREATE SCHEMA IF NOT EXISTS "imperio_royale";

-- Habilitar extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLA: users
-- ============================================
CREATE TABLE IF NOT EXISTS "imperio_royale"."users" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "username" VARCHAR(50) NOT NULL UNIQUE,
  "email" VARCHAR(255) NOT NULL UNIQUE,
  "password_hash" TEXT NOT NULL,
  "is_admin" BOOLEAN DEFAULT FALSE NOT NULL,
  "created_at" TIMESTAMP DEFAULT NOW() NOT NULL,
  "updated_at" TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ============================================
-- TABLA: news
-- ============================================
CREATE TABLE IF NOT EXISTS "imperio_royale"."news" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "title" VARCHAR(255) NOT NULL,
  "description" TEXT NOT NULL,
  "image" TEXT NOT NULL,
  "category" VARCHAR(100) NOT NULL,
  "content" TEXT NOT NULL,
  "duration" VARCHAR(20) DEFAULT '5 min' NOT NULL,
  "featured" BOOLEAN DEFAULT FALSE NOT NULL,
  "author_id" UUID REFERENCES "imperio_royale"."users"("id") ON DELETE SET NULL,
  "created_at" TIMESTAMP DEFAULT NOW() NOT NULL,
  "updated_at" TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ============================================
-- TABLA: guides
-- ============================================
CREATE TABLE IF NOT EXISTS "imperio_royale"."guides" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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

-- ============================================
-- ÍNDICES
-- ============================================
CREATE INDEX IF NOT EXISTS "idx_users_email" ON "imperio_royale"."users"("email");
CREATE INDEX IF NOT EXISTS "idx_users_username" ON "imperio_royale"."users"("username");
CREATE INDEX IF NOT EXISTS "idx_news_category" ON "imperio_royale"."news"("category");
CREATE INDEX IF NOT EXISTS "idx_news_featured" ON "imperio_royale"."news"("featured");
CREATE INDEX IF NOT EXISTS "idx_news_created_at" ON "imperio_royale"."news"("created_at" DESC);
CREATE INDEX IF NOT EXISTS "idx_guides_difficulty" ON "imperio_royale"."guides"("difficulty");
CREATE INDEX IF NOT EXISTS "idx_guides_created_at" ON "imperio_royale"."guides"("created_at" DESC);

-- ============================================
-- TRIGGERS para updated_at
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON "imperio_royale"."users"
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_news_updated_at
  BEFORE UPDATE ON "imperio_royale"."news"
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_guides_updated_at
  BEFORE UPDATE ON "imperio_royale"."guides"
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- DATOS DE PRUEBA
-- ============================================
INSERT INTO "imperio_royale"."users" ("username", "email", "password_hash", "is_admin")
VALUES 
  ('admin', 'nicho123@gmail.com', '$2a$10$rQZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXK', true)
ON CONFLICT (email) DO NOTHING;

INSERT INTO "imperio_royale"."news" ("title", "description", "image", "category", "content", "duration", "featured")
VALUES 
  (
    'Temporada 56: Choque de Leyendas',
    'Nuevas cartas, evolución del Bárbaro y espectaculares recompensas de temporada en el Pase Royale.',
    'https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg',
    'IMPORTANTE',
    '<h1>Temporada 56: Choque de Leyendas</h1><p>La nueva temporada trae cambios emocionantes al juego...</p><h2>Nuevas Cartas</h2><p>Descubre las nuevas cartas legendarias...</p>',
    '5 min',
    true
  ),
  (
    'Nuevo Evento: Desafío Épico',
    'Participa en el evento especial de esta semana con recompensas exclusivas.',
    'https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp',
    'ACTUALIZACIONES',
    '<h1>Desafío Épico</h1><p>Este fin de semana tenemos un evento especial...</p>',
    '3 min',
    true
  ),
  (
    'Balance de Cartas - Actualización',
    'Importantes cambios en el balance de cartas para una experiencia más equilibrada.',
    'https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg',
    'BALANCE',
    '<h1>Cambios de Balance</h1><p>Los siguientes cambios entran en vigor...</p>',
    '7 min',
    false
  )
ON CONFLICT DO NOTHING;

INSERT INTO "imperio_royale"."guides" ("title", "description", "image", "difficulty", "content", "duration", "steps")
VALUES 
  (
    'Guía Completa: Mazo de Montapuercos',
    'Aprende a dominar el meta con este poderoso mazo de Montapuercos.',
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
    'Intermedio',
    '<h1>Mazo de Montapuercos</h1><h2>Composición del Mazo</h2><p>Este mazo se compone de...</p><h2>Estrategia</h2><p>La clave es...</p>',
    '10 min',
    8
  ),
  (
    'Cómo Subir a Arena Legendaria',
    'Consejos y estrategias para alcanzar la arena legendaria rápidamente.',
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800',
    'Principiante',
    '<h1>Camino a Legendaria</h1><p>Sigue estos pasos para llegar a la cima...</p>',
    '15 min',
    10
  )
ON CONFLICT DO NOTHING;

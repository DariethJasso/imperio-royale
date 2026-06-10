-- ============================================
-- IMPERIO ROYALE - SUPABASE DATABASE SCHEMA
-- ============================================

-- Habilitar extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLA: users
-- Usuarios del sistema con roles
-- ============================================
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para búsquedas rápidas
CREATE INDEX idx_users_email ON public.users(email);
CREATE INDEX idx_users_username ON public.users(username);
CREATE INDEX idx_users_is_admin ON public.users(is_admin);

-- ============================================
-- TABLA: news
-- Noticias del blog
-- ============================================
CREATE TABLE IF NOT EXISTS "public".news (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  content TEXT NOT NULL,
  duration VARCHAR(20) DEFAULT '5 min',
  featured BOOLEAN DEFAULT FALSE,
  author_id UUID REFERENCES "public".users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para búsquedas y filtros
CREATE INDEX idx_news_category ON "public".news(category);
CREATE INDEX idx_news_featured ON "public".news(featured);
CREATE INDEX idx_news_created_at ON "public".news(created_at DESC);
CREATE INDEX idx_news_author_id ON "public".news(author_id);

-- ============================================
-- TABLA: guides
-- Guías del blog
-- ============================================
CREATE TABLE IF NOT EXISTS "public".guides (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image TEXT NOT NULL,
  difficulty VARCHAR(50) NOT NULL DEFAULT 'Intermedio',
  content TEXT NOT NULL,
  duration VARCHAR(20) DEFAULT '10 min',
  steps INTEGER DEFAULT 5,
  author_id UUID REFERENCES "public".users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para búsquedas y filtros
CREATE INDEX idx_guides_difficulty ON "public".guides(difficulty);
CREATE INDEX idx_guides_created_at ON "public".guides(created_at DESC);
CREATE INDEX idx_guides_author_id ON "public".guides(author_id);

-- ============================================
-- FUNCIONES: Actualizar timestamp automáticamente
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para actualizar updated_at
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON "public".users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_news_updated_at
  BEFORE UPDATE ON "public".news
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_guides_updated_at
  BEFORE UPDATE ON "public".guides
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Habilitar RLS en todas las tablas
ALTER TABLE "public".users ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public".news ENABLE ROW LEVEL SECURITY;
ALTER TABLE "public".guides ENABLE ROW LEVEL SECURITY;

-- Políticas para USERS
-- Todos pueden leer usuarios (para mostrar autores)
CREATE POLICY "Users are viewable by everyone"
  ON "public".users FOR SELECT
  USING (true);

-- Solo admins pueden insertar/actualizar/eliminar usuarios
CREATE POLICY "Only admins can insert users"
  ON "public".users FOR INSERT
  WITH CHECK (is_admin = true);

CREATE POLICY "Only admins can update users"
  ON "public".users FOR UPDATE
  USING (is_admin = true);

CREATE POLICY "Only admins can delete users"
  ON "public".users FOR DELETE
  USING (is_admin = true);

-- Políticas para NEWS
-- Todos pueden leer noticias
CREATE POLICY "News are viewable by everyone"
  ON "public".news FOR SELECT
  USING (true);

-- Solo admins pueden crear/editar/eliminar noticias
CREATE POLICY "Only admins can insert news"
  ON "public".news FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM "public".users
      WHERE users.id = auth.uid() AND users.is_admin = true
    )
  );

CREATE POLICY "Only admins can update news"
  ON "public".news FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM "public".users
      WHERE users.id = auth.uid() AND users.is_admin = true
    )
  );

CREATE POLICY "Only admins can delete news"
  ON "public".news FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM "public".users
      WHERE users.id = auth.uid() AND users.is_admin = true
    )
  );

-- Políticas para GUIDES
-- Todos pueden leer guías
CREATE POLICY "Guides are viewable by everyone"
  ON "public".guides FOR SELECT
  USING (true);

-- Solo admins pueden crear/editar/eliminar guías
CREATE POLICY "Only admins can insert guides"
  ON "public".guides FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM "public".users
      WHERE users.id = auth.uid() AND users.is_admin = true
    )
  );

CREATE POLICY "Only admins can update guides"
  ON "public".guides FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM "public".users
      WHERE users.id = auth.uid() AND users.is_admin = true
    )
  );

CREATE POLICY "Only admins can delete guides"
  ON "public".guides FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM "public".users
      WHERE users.id = auth.uid() AND users.is_admin = true
    )
  );

-- ============================================
-- DATOS DE PRUEBA
-- ============================================

-- Insertar usuario admin (password: admin123)
-- NOTA: En producción, usa bcrypt para hashear passwords
INSERT INTO "public".users (username, email, password_hash, is_admin)
VALUES 
  ('admin', 'nicho123@gmail.com', '$2a$10$rQZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXK', true),
  ('usuario_demo', 'demo@ejemplo.com', '$2a$10$rQZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXKZ9vXK', false)
ON CONFLICT (email) DO NOTHING;

-- Insertar noticias de ejemplo
INSERT INTO "public".news (title, description, image, category, content, duration, featured)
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

-- Insertar guías de ejemplo
INSERT INTO "public".guides (title, description, image, difficulty, content, duration, steps)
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

-- ============================================
-- VISTAS ÚTILES
-- ============================================

-- Vista de noticias con información del autor
CREATE OR REPLACE VIEW "public".news_with_author AS
SELECT 
  n.*,
  u.username as author_name,
  u.email as author_email
FROM "public".news n
LEFT JOIN "public".users u ON n.author_id = u.id
ORDER BY n.created_at DESC;

-- Vista de guías con información del autor
CREATE OR REPLACE VIEW "public".guides_with_author AS
SELECT 
  g.*,
  u.username as author_name,
  u.email as author_email
FROM "public".guides g
LEFT JOIN "public".users u ON g.author_id = u.id
ORDER BY g.created_at DESC;

-- ============================================
-- COMENTARIOS
-- ============================================
COMMENT ON TABLE "public".users IS 'Usuarios del sistema con roles de admin';
COMMENT ON TABLE "public".news IS 'Noticias del blog de Clash Royale';
COMMENT ON TABLE "public".guides IS 'Guías y tutoriales del juego';
COMMENT ON COLUMN "public".users.is_admin IS 'Indica si el usuario tiene permisos de administrador';
COMMENT ON COLUMN "public".news.featured IS 'Indica si la noticia aparece en el carrusel principal';

-- ============================================
-- MIGRACIÓN: Agregar tabla de recompensas
-- ============================================

-- Crear tabla de recompensas
CREATE TABLE IF NOT EXISTS "imperio_royale"."rewards" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" VARCHAR(255) NOT NULL,
  "type" VARCHAR(100) NOT NULL,
  "image" TEXT NOT NULL,
  "qr_image" TEXT,
  "manual_code" TEXT,
  "link" TEXT,
  "expiration_date" TIMESTAMP NOT NULL,
  "is_active" BOOLEAN DEFAULT true NOT NULL,
  "created_at" TIMESTAMP DEFAULT NOW() NOT NULL,
  "updated_at" TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Trigger para actualizar updated_at automáticamente
CREATE TRIGGER update_rewards_updated_at
  BEFORE UPDATE ON "imperio_royale"."rewards"
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Datos de ejemplo (reemplazar URLs con las imágenes reales subidas)
INSERT INTO "imperio_royale"."rewards" ("name", "type", "image", "qr_image", "manual_code", "link", "expiration_date", "is_active")
VALUES 
  (
    'Cofre Legendario Gratis',
    'Cofre',
    'https://static.wikia.nocookie.net/clashroyale/images/8/8e/LegendaryChest.png',
    NULL, -- Subir imagen QR desde el panel admin
    'LEGEND2026',
    'https://link.clashroyale.com/es?code=LEGEND2026',
    '2026-12-31 23:59:59',
    true
  ),
  (
    '500 Gemas Gratis',
    'Gemas',
    'https://static.wikia.nocookie.net/clashroyale/images/5/5f/Gem.png',
    NULL, -- Subir imagen QR desde el panel admin
    'GEMS500',
    'https://link.clashroyale.com/es?code=GEMS500',
    '2026-06-30 23:59:59',
    true
  ),
  (
    '10,000 Oro',
    'Oro',
    'https://static.wikia.nocookie.net/clashroyale/images/6/6f/Gold.png',
    NULL, -- Subir imagen QR desde el panel admin
    'GOLD10K',
    'https://link.clashroyale.com/es?code=GOLD10K',
    '2026-07-15 23:59:59',
    true
  )
ON CONFLICT DO NOTHING;

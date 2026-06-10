# 🚀 Configuración de Drizzle ORM para Imperio Royale

## ✅ **Ya Instalado**
- ✅ `drizzle-orm` - ORM para PostgreSQL
- ✅ `postgres` - Cliente de PostgreSQL
- ✅ Schema definido en `src/db/schema.ts`
- ✅ Conexión configurada en `src/db/index.ts`
- ✅ API route `/api/news` creada
- ✅ Migración SQL en `drizzle/0000_init.sql`

## 📋 **Pasos para Configurar**

### **1. Obtener la Connection String de Supabase**

1. Ve a tu proyecto en [Supabase](https://supabase.com)
2. Click en **Settings** (⚙️) → **Database**
3. Busca la sección **Connection String**
4. Selecciona **URI** (no Pooler)
5. Copia la cadena que se ve así:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres
   ```
6. Reemplaza `[YOUR-PASSWORD]` con tu contraseña real

### **2. Configurar Variables de Entorno**

1. Crea el archivo `.env.local` en la raíz del proyecto:
   ```bash
   touch .env.local
   ```

2. Agrega la connection string:
   ```env
   DATABASE_URL=postgresql://postgres:TU_PASSWORD@db.xxxxx.supabase.co:5432/postgres?schema=imperio_royale
   ```

   **⚠️ IMPORTANTE**: Agrega `?schema=imperio_royale` al final

### **3. Ejecutar la Migración SQL**

1. Ve a **Supabase SQL Editor**
2. Copia TODO el contenido de `drizzle/0000_init.sql`
3. Pégalo en el editor
4. Click en **Run** (botón verde)
5. Verifica que aparezca "Success"

### **4. Verificar las Tablas**

1. En Supabase, ve a **Table Editor**
2. Cambia el schema de `public` a `imperio_royale` (dropdown arriba)
3. Deberías ver 3 tablas:
   - ✅ `users`
   - ✅ `news`
   - ✅ `guides`

### **5. Reiniciar el Servidor**

```bash
pnpm dev
```

### **6. Probar**

1. Ve a `http://localhost:3000/noticias`
2. Abre la consola del navegador (F12)
3. Deberías ver:
   ```
   🔍 Fetching news from database...
   ✅ News fetched: [...]
   📊 Total news: 3
   ```

## 📊 **Estructura del Schema**

### **Schema: `imperio_royale`**

```typescript
// Tablas
- users (id, username, email, password_hash, is_admin)
- news (id, title, description, image, category, content, duration, featured)
- guides (id, title, description, image, difficulty, content, duration, steps)
```

### **Relaciones**
- `news.author_id` → `users.id`
- `guides.author_id` → `users.id`

## 🔧 **Uso en el Código**

### **Obtener todas las noticias:**
```typescript
import { db } from '@/db';
import { news } from '@/db/schema';
import { desc } from 'drizzle-orm';

const allNews = await db
  .select()
  .from(news)
  .orderBy(desc(news.createdAt));
```

### **Filtrar noticias destacadas:**
```typescript
import { eq } from 'drizzle-orm';

const featuredNews = await db
  .select()
  .from(news)
  .where(eq(news.featured, true))
  .orderBy(desc(news.createdAt));
```

### **Insertar una noticia:**
```typescript
await db.insert(news).values({
  title: 'Nueva Temporada',
  description: 'Descripción...',
  image: 'https://...',
  category: 'IMPORTANTE',
  content: '<h1>Contenido HTML</h1>',
  duration: '5 min',
  featured: true,
});
```

## 🎯 **Ventajas de Drizzle vs Supabase Client**

| Característica | Drizzle ORM | Supabase Client |
|----------------|-------------|-----------------|
| **Type Safety** | ✅ 100% TypeScript | ⚠️ Parcial |
| **Schemas Personalizados** | ✅ Sí | ❌ Solo `public` |
| **Performance** | ✅ Queries directas | ⚠️ API REST |
| **Migraciones** | ✅ SQL puro | ⚠️ Limitado |
| **Relaciones** | ✅ Nativas | ⚠️ Manual |

## 📝 **Datos de Prueba Incluidos**

La migración incluye:
- ✅ 1 usuario admin (nicho123@gmail.com)
- ✅ 3 noticias de ejemplo
- ✅ 2 guías de ejemplo

## 🔒 **Seguridad**

- ✅ Passwords hasheados con bcrypt
- ✅ Schema aislado (`imperio_royale`)
- ✅ Conexión directa a PostgreSQL
- ✅ Variables de entorno protegidas

## 🚨 **Troubleshooting**

### Error: "relation does not exist"
- Verifica que ejecutaste la migración SQL
- Asegúrate de que el schema sea `imperio_royale`

### Error: "connection refused"
- Verifica la `DATABASE_URL` en `.env.local`
- Asegúrate de que la contraseña sea correcta

### No se muestran datos
- Verifica que las tablas tengan datos en Supabase Table Editor
- Revisa la consola del navegador para errores

## 📚 **Próximos Pasos**

1. ✅ Conectar el Hero component para mostrar noticias destacadas
2. ✅ Crear API route para guías
3. ✅ Integrar el admin panel con Drizzle
4. ✅ Agregar autenticación con NextAuth

¡Todo listo para usar Drizzle ORM! 🎉

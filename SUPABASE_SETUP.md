# 🚀 Configuración de Supabase para Imperio Royale

## Paso 1: Crear Proyecto en Supabase

1. Ve a [https://supabase.com](https://supabase.com)
2. Crea una cuenta o inicia sesión
3. Click en "New Project"
4. Completa:
   - **Name**: imperio-royale
   - **Database Password**: (guarda esta contraseña)
   - **Region**: Elige la más cercana a tu ubicación
5. Click en "Create new project" y espera 2-3 minutos

## Paso 2: Ejecutar el Schema SQL

1. En tu proyecto de Supabase, ve a **SQL Editor** (icono de base de datos en el menú lateral)
2. Click en "New query"
3. Copia TODO el contenido del archivo `supabase-schema.sql`
4. Pégalo en el editor SQL
5. Click en "Run" (botón verde abajo a la derecha)
6. Verifica que aparezca "Success. No rows returned"

## Paso 3: Obtener las Credenciales

1. Ve a **Project Settings** (icono de engranaje abajo en el menú lateral)
2. Click en **API** en el menú lateral
3. Copia estos valores:
   - **Project URL** (ejemplo: `https://xxxxx.supabase.co`)
   - **anon public** key (la llave larga que empieza con `eyJ...`)

## Paso 4: Configurar Variables de Entorno

1. En la raíz del proyecto, crea un archivo llamado `.env.local`
2. Agrega estas líneas (reemplaza con tus valores):

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

3. Guarda el archivo

## Paso 5: Verificar la Instalación

1. Reinicia el servidor de desarrollo:
   ```bash
   pnpm dev
   ```

2. Ve a la página de noticias: `http://localhost:3000/noticias`
3. Deberías ver las noticias de ejemplo cargadas desde Supabase

## Paso 6: Crear Usuario Admin

El schema ya incluye un usuario admin de ejemplo:
- **Email**: nicho123@gmail.com
- **Username**: admin
- **Password**: admin123

**⚠️ IMPORTANTE**: En producción, cambia esta contraseña inmediatamente.

## 📊 Estructura de la Base de Datos

### Tabla: `users`
- `id` (UUID) - Primary Key
- `username` (VARCHAR) - Nombre de usuario único
- `email` (VARCHAR) - Email único
- `password_hash` (TEXT) - Contraseña hasheada
- `is_admin` (BOOLEAN) - Indica si es administrador
- `created_at` / `updated_at` (TIMESTAMP)

### Tabla: `news`
- `id` (UUID) - Primary Key
- `title` (VARCHAR) - Título de la noticia
- `description` (TEXT) - Descripción corta
- `image` (TEXT) - URL de la imagen
- `category` (VARCHAR) - Categoría (IMPORTANTE, ACTUALIZACIONES, etc.)
- `content` (TEXT) - Contenido HTML del editor
- `duration` (VARCHAR) - Tiempo de lectura
- `featured` (BOOLEAN) - Aparece en página principal
- `author_id` (UUID) - Referencia a users
- `created_at` / `updated_at` (TIMESTAMP)

### Tabla: `guides`
- `id` (UUID) - Primary Key
- `title` (VARCHAR) - Título de la guía
- `description` (TEXT) - Descripción corta
- `image` (TEXT) - URL de la imagen
- `difficulty` (VARCHAR) - Principiante, Intermedio, Avanzado
- `content` (TEXT) - Contenido HTML del editor
- `duration` (VARCHAR) - Tiempo de lectura
- `steps` (INTEGER) - Número de pasos
- `author_id` (UUID) - Referencia a users
- `created_at` / `updated_at` (TIMESTAMP)

## 🔒 Seguridad (Row Level Security)

El schema incluye políticas RLS que:
- ✅ Todos pueden **leer** noticias y guías
- ✅ Solo **admins** pueden crear/editar/eliminar contenido
- ✅ Los usuarios están protegidos con políticas específicas

## 🎨 Datos de Prueba

El schema incluye:
- 2 usuarios (1 admin, 1 normal)
- 3 noticias de ejemplo
- 2 guías de ejemplo

## 🔧 Troubleshooting

### Error: "relation does not exist"
- Asegúrate de haber ejecutado el schema SQL completo
- Verifica en **Table Editor** que las tablas existan

### Error: "Invalid API key"
- Verifica que copiaste la **anon public** key correcta
- Asegúrate de que el archivo `.env.local` esté en la raíz del proyecto

### No se muestran datos
- Verifica en **Table Editor** que las tablas tengan datos
- Revisa la consola del navegador para errores
- Asegúrate de que las políticas RLS estén habilitadas

## 📚 Próximos Pasos

Una vez configurado Supabase:
1. El sistema cargará datos reales desde la base de datos
2. El panel de admin guardará en Supabase (no localStorage)
3. Los usuarios se autenticarán contra Supabase
4. Todo funcionará en producción sin cambios

## 🌐 Despliegue en Producción

Cuando despliegues a Vercel/Netlify:
1. Agrega las variables de entorno en la configuración del proyecto
2. Las mismas variables `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. ¡Listo! Tu app funcionará con la base de datos real

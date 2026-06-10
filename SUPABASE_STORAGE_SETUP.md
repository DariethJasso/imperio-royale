# Configuración de Supabase Storage para Imágenes

## Pasos para configurar el bucket de imágenes en Supabase

### 1. Crear el Bucket en Supabase

1. Ve a tu proyecto en [Supabase Dashboard](https://app.supabase.com)
2. En el menú lateral, selecciona **Storage**
3. Haz clic en **"Create a new bucket"**
4. Configura el bucket con los siguientes datos:
   - **Name**: `images`
   - **Public bucket**: ✅ **Activado** (para que las imágenes sean accesibles públicamente)
   - Haz clic en **"Create bucket"**

### 2. Configurar las Políticas de Acceso (Policies)

Para permitir que el admin pueda subir imágenes y que todos puedan verlas:

1. En el bucket `images`, ve a la pestaña **"Policies"**
2. Crea las siguientes políticas:

#### Política para Lectura Pública (SELECT)
```sql
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'images' );
```

#### Política para Subida (INSERT)
```sql
CREATE POLICY "Authenticated users can upload"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'images' );
```

#### Política para Actualización (UPDATE)
```sql
CREATE POLICY "Authenticated users can update"
ON storage.objects FOR UPDATE
USING ( bucket_id = 'images' );
```

#### Política para Eliminación (DELETE)
```sql
CREATE POLICY "Authenticated users can delete"
ON storage.objects FOR DELETE
USING ( bucket_id = 'images' );
```

### 3. Agregar la Variable de Entorno

Necesitas agregar la **Service Role Key** a tu archivo `.env.local`:

1. En Supabase Dashboard, ve a **Settings** → **API**
2. Copia la **service_role key** (⚠️ **NUNCA** compartas esta clave)
3. Agrégala a tu archivo `.env.local`:

```env
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key_aqui
```

### 4. Estructura de Carpetas en el Bucket

El sistema creará automáticamente las siguientes carpetas:
- `news/` - Imágenes de noticias
- `guides/` - Imágenes de guías
- `rewards/` - Imágenes de recompensas (principal y QR)

### 5. Verificar la Configuración

1. Ve al panel de admin: `/admin`
2. Intenta crear una noticia, guía o recompensa
3. Sube una imagen usando el componente de carga
4. Verifica que la imagen se haya subido correctamente en **Storage** → **images**

## Características del Sistema de Carga

- ✅ **Validación de tipo**: Solo acepta imágenes (PNG, JPG, GIF, etc.)
- ✅ **Límite de tamaño**: Máximo 5MB por imagen
- ✅ **Preview en tiempo real**: Muestra la imagen antes de guardar
- ✅ **Nombres únicos**: Genera nombres automáticos para evitar conflictos
- ✅ **URLs públicas**: Las imágenes son accesibles públicamente

## Solución de Problemas

### Error: "Error al subir la imagen a Supabase"
- Verifica que el bucket `images` existe
- Verifica que las políticas de acceso están configuradas
- Verifica que `SUPABASE_SERVICE_ROLE_KEY` está en `.env.local`

### Error: "La imagen no se muestra"
- Verifica que el bucket es **público**
- Verifica que la política de lectura pública está activa
- Revisa la URL generada en la consola del navegador

### Error: "No se proporcionó ningún archivo"
- Asegúrate de seleccionar una imagen válida
- Verifica que el archivo no supera los 5MB

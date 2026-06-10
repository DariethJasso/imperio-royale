# 📢 Google AdSense - Configuración

## ✅ Script Global Instalado

El script de AdSense ya está instalado en `src/app/layout.tsx`:
```html
<script 
  async 
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7169746565899182"
  crossOrigin="anonymous"
/>
```

## 📍 Ubicaciones de Anuncios

### **Página Principal (`/`)**
1. **Después del Hero** - Horizontal
2. **Después de Últimas Noticias** - Auto
3. **Antes de Estrategias** - Rectangle

### **Página de Noticias (`/noticias`)**
4. **Antes del Grid de Noticias** - Horizontal

### **NewsDialog (Modal de Noticia)**
5. **Después del Contenido del Artículo** - Rectangle

## 🔧 Cómo Obtener los Ad Slots Reales

### **Paso 1: Ir a Google AdSense**
1. Ve a https://www.google.com/adsense
2. Inicia sesión con tu cuenta

### **Paso 2: Crear Unidades de Anuncios**
1. Click en **"Anuncios"** en el menú lateral
2. Click en **"Por unidad de anuncio"**
3. Click en **"Crear nueva unidad de anuncio"**

### **Paso 3: Crear 5 Unidades**

#### **Anuncio 1: Hero Bottom**
- Nombre: `Imperio Royale - Hero Bottom`
- Tipo: **Display adaptable**
- Tamaño: Horizontal
- Copiar el `data-ad-slot` (ej: `1234567890`)

#### **Anuncio 2: After News Section**
- Nombre: `Imperio Royale - After News`
- Tipo: **Display adaptable**
- Tamaño: Auto
- Copiar el `data-ad-slot`

#### **Anuncio 3: Before Strategies**
- Nombre: `Imperio Royale - Before Strategies`
- Tipo: **Display adaptable**
- Tamaño: Rectángulo
- Copiar el `data-ad-slot`

#### **Anuncio 4: News Page Top**
- Nombre: `Imperio Royale - News Page`
- Tipo: **Display adaptable**
- Tamaño: Horizontal
- Copiar el `data-ad-slot`

#### **Anuncio 5: Article Bottom**
- Nombre: `Imperio Royale - Article Bottom`
- Tipo: **Display adaptable**
- Tamaño: Rectángulo
- Copiar el `data-ad-slot`

## 🔄 Reemplazar Ad Slots

### **Archivo: `src/app/page.tsx`**
```tsx
// Línea 19 - Reemplazar "1234567890" con tu Ad Slot 1
adSlot="TU_AD_SLOT_1"

// Línea 30 - Reemplazar "1234567891" con tu Ad Slot 2
adSlot="TU_AD_SLOT_2"

// Línea 42 - Reemplazar "1234567892" con tu Ad Slot 3
adSlot="TU_AD_SLOT_3"
```

### **Archivo: `src/app/noticias/page.tsx`**
```tsx
// Línea 173 - Reemplazar "1234567893" con tu Ad Slot 4
adSlot="TU_AD_SLOT_4"
```

### **Archivo: `src/components/NewsDialog.tsx`**
```tsx
// Línea 86 - Reemplazar "1234567894" con tu Ad Slot 5
adSlot="TU_AD_SLOT_5"
```

## 📱 Anuncios Responsivos

Todos los anuncios están configurados con:
- ✅ `fullWidthResponsive={true}` - Se adaptan al ancho del contenedor
- ✅ Padding responsive para móvil y desktop
- ✅ Formatos optimizados por ubicación

## ⏱️ Tiempo de Activación

- Los anuncios pueden tardar **24-48 horas** en aparecer después de:
  1. Crear las unidades de anuncio
  2. Reemplazar los Ad Slots
  3. Desplegar el sitio

## 🚀 Verificación

1. Abre las DevTools del navegador (F12)
2. Ve a la pestaña **Console**
3. Busca errores de AdSense
4. Si ves `adsbygoogle.push()` sin errores, está funcionando

## 💡 Notas Importantes

- **No hagas click en tus propios anuncios** - Google puede banear tu cuenta
- Los anuncios de prueba pueden no aparecer en desarrollo
- Usa el modo **"Test ads"** en AdSense para pruebas
- Los anuncios reales solo aparecen en producción con dominio verificado

## 📊 Rendimiento Esperado

Con estas ubicaciones estratégicas:
- **3 anuncios** en página principal (alto tráfico)
- **1 anuncio** en página de noticias
- **1 anuncio** en cada artículo (alto engagement)

**Estimado**: 5-7 impresiones por visita de usuario

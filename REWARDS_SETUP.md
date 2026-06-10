# 🎁 Sistema de Recompensas - Guía de Implementación

## ✅ Archivos Creados

### 1. **Schema de Base de Datos**
- ✅ `src/db/schema.ts` - Tabla `rewards` agregada
- ✅ `drizzle/0001_add_rewards.sql` - Migración SQL

### 2. **API Routes**
- ✅ `src/app/api/rewards/route.ts` - CRUD completo

## 📋 Pasos para Activar el Sistema

### **Paso 1: Ejecutar la Migración SQL**

1. Ve a tu panel de Supabase
2. SQL Editor
3. Copia y pega el contenido de `drizzle/0001_add_rewards.sql`
4. Click en "Run"

### **Paso 2: Agregar Pestaña de Recompensas al Admin Panel**

El archivo `src/app/admin/page.tsx` ya tiene:
- ✅ Interface `RewardItem`
- ✅ State `rewards`
- ✅ Fetch de rewards en `useEffect`

**Falta agregar:**

#### A. En la función `handleSave` (línea ~132):

Reemplazar el `else` con:

```tsx
} else if (activeTab === "guides") {
  // TODO: Implement guides API
  const newItem = {
    id: editingItem?.id || Date.now().toString(),
    ...formData,
    date: new Date().toISOString().split("T")[0],
  };
  const updatedGuides = editingItem
    ? guides.map((g) => (g.id === editingItem.id ? newItem as GuideItem : g))
    : [...guides, newItem as GuideItem];
  setGuides(updatedGuides);
} else if (activeTab === "rewards") {
  const method = editingItem ? 'PUT' : 'POST';
  const body = editingItem 
    ? { id: editingItem.id, ...formData }
    : {
        name: formData.name,
        type: formData.type,
        image: formData.image,
        qrImage: formData.qrImage || null,
        manualCode: formData.manualCode || null,
        link: formData.link || null,
        expirationDate: formData.expirationDate,
        isActive: formData.isActive,
      };

  const response = await fetch('/api/rewards', {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (response.ok) {
    const savedReward = await response.json();
    if (editingItem) {
      setRewards(rewards.map((r) => (r.id === editingItem.id ? savedReward : r)));
    } else {
      setRewards([...rewards, savedReward]);
    }
  }
}
```

#### B. En la función `handleDelete` (línea ~159):

Agregar después del bloque de news:

```tsx
} else if (activeTab === "rewards") {
  const response = await fetch(`/api/rewards?id=${id}`, {
    method: 'DELETE',
  });

  if (response.ok) {
    setRewards(rewards.filter((r) => r.id !== id));
  }
}
```

#### C. En la función `resetForm`:

Agregar los campos de reward:

```tsx
const resetForm = () => {
  setFormData({
    title: "",
    description: "",
    image: "",
    category: "",
    difficulty: "Intermedio",
    content: "",
    duration: "5 min",
    steps: 5,
    featured: false,
    // Reward fields
    name: "",
    type: "",
    qrImage: "",
    manualCode: "",
    link: "",
    expirationDate: "",
    isActive: true,
  });
};
```

#### D. En el JSX de las pestañas (busca donde están "Noticias" y "Guías"):

Agregar:

```tsx
<button
  onClick={() => setActiveTab("rewards")}
  className={`px-6 py-3 font-bold rounded-t-lg transition-all ${
    activeTab === "rewards"
      ? "bg-blue-600 text-white"
      : "bg-gray-800 text-gray-400 hover:bg-gray-700"
  }`}
>
  Recompensas
</button>
```

#### E. En el formulario del editor, agregar campos para rewards:

```tsx
{activeTab === "rewards" && (
  <>
    <div>
      <label className="block text-sm font-bold text-gray-300 mb-2">
        Nombre de la Recompensa *
      </label>
      <input
        type="text"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
        placeholder="Ej: Cofre Legendario Gratis"
        required
      />
    </div>

    <div>
      <label className="block text-sm font-bold text-gray-300 mb-2">
        Tipo *
      </label>
      <input
        type="text"
        value={formData.type}
        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
        placeholder="Ej: Cofre, Gemas, Oro, Pase Royale"
        required
      />
    </div>

    <div>
      <label className="block text-sm font-bold text-gray-300 mb-2">
        URL de Imagen *
      </label>
      <input
        type="url"
        value={formData.image}
        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
        placeholder="https://ejemplo.com/imagen.png"
        required
      />
    </div>

    <div>
      <label className="block text-sm font-bold text-gray-300 mb-2">
        Imagen QR (Opcional)
      </label>
      <input
        type="url"
        value={formData.qrImage}
        onChange={(e) => setFormData({ ...formData, qrImage: e.target.value })}
        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
        placeholder="https://ejemplo.com/qr.png"
      />
    </div>

    <div>
      <label className="block text-sm font-bold text-gray-300 mb-2">
        Código Manual (Opcional)
      </label>
      <input
        type="text"
        value={formData.manualCode}
        onChange={(e) => setFormData({ ...formData, manualCode: e.target.value })}
        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white font-mono"
        placeholder="CODIGO123"
      />
    </div>

    <div>
      <label className="block text-sm font-bold text-gray-300 mb-2">
        Link de Redención (Opcional)
      </label>
      <input
        type="url"
        value={formData.link}
        onChange={(e) => setFormData({ ...formData, link: e.target.value })}
        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
        placeholder="https://link.clashroyale.com/..."
      />
    </div>

    <div>
      <label className="block text-sm font-bold text-gray-300 mb-2">
        Fecha de Expiración *
      </label>
      <input
        type="datetime-local"
        value={formData.expirationDate}
        onChange={(e) => setFormData({ ...formData, expirationDate: e.target.value })}
        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
        required
      />
    </div>

    <div className="flex items-center gap-3">
      <input
        type="checkbox"
        id="isActive"
        checked={formData.isActive}
        onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
        className="w-5 h-5 bg-gray-800 border-gray-700 rounded"
      />
      <label htmlFor="isActive" className="text-sm font-bold text-gray-300">
        Recompensa Activa
      </label>
    </div>
  </>
)}
```

#### F. En la lista de items, agregar la sección de rewards:

```tsx
{activeTab === "rewards" && (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {rewards.map((reward) => (
      <div
        key={reward.id}
        className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition-all"
      >
        <img
          src={reward.image}
          alt={reward.name}
          className="w-full h-40 object-cover rounded-lg mb-4"
        />
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-white">{reward.name}</h3>
          <span className={`px-2 py-1 rounded text-xs font-bold ${
            reward.isActive ? 'bg-green-600 text-white' : 'bg-gray-600 text-gray-300'
          }`}>
            {reward.isActive ? 'Activa' : 'Inactiva'}
          </span>
        </div>
        <p className="text-blue-400 text-sm mb-2">{reward.type}</p>
        <p className="text-gray-400 text-xs mb-4">
          Expira: {new Date(reward.expirationDate).toLocaleDateString('es-ES')}
        </p>
        {reward.manualCode && (
          <p className="text-yellow-400 text-sm font-mono mb-2">
            Código: {reward.manualCode}
          </p>
        )}
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => {
              setEditingItem(reward);
              setFormData({
                ...formData,
                name: reward.name,
                type: reward.type,
                image: reward.image,
                qrImage: reward.qrImage || "",
                manualCode: reward.manualCode || "",
                link: reward.link || "",
                expirationDate: new Date(reward.expirationDate).toISOString().slice(0, 16),
                isActive: reward.isActive,
              });
              setShowEditor(true);
            }}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center gap-2"
          >
            <Edit size={16} />
            Editar
          </button>
          <button
            onClick={() => handleDelete(reward.id)}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    ))}
  </div>
)}
```

## 🎯 Estructura de la Tabla Rewards

```sql
rewards (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(100) NOT NULL,
  image TEXT NOT NULL,
  qr_image TEXT,
  manual_code TEXT,
  link TEXT,
  expiration_date TIMESTAMP NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
)
```

## 📱 Campos del Formulario

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| Nombre | Text | ✅ | Nombre de la recompensa |
| Tipo | Text | ✅ | Categoría (Gemas, Cofre, Oro, etc.) |
| Imagen | URL | ✅ | URL de la imagen principal |
| Imagen QR | URL | ❌ | URL del código QR |
| Código Manual | Text | ❌ | Código alfanumérico |
| Link | URL | ❌ | Link de redención |
| Fecha Expiración | DateTime | ✅ | Cuándo expira |
| Activa | Boolean | ✅ | Si está disponible |

## 🚀 Próximos Pasos

1. ✅ Ejecutar migración SQL en Supabase
2. ⏳ Actualizar admin panel con los cambios arriba
3. ⏳ Crear página `/recompensas` para mostrar al público
4. ⏳ Agregar componente de tarjeta de recompensa

¿Quieres que implemente los cambios en el admin panel automáticamente?

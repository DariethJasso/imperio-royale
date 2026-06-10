# Sistema de Autenticación - Imperio Royale

## ✅ Implementación Completada

El sistema de autenticación ahora está conectado a la base de datos PostgreSQL usando Drizzle ORM.

## 📋 Cambios Realizados

### 1. **APIs de Autenticación**
- ✅ `/api/auth/register` - Registro de nuevos usuarios
- ✅ `/api/auth/login` - Inicio de sesión

### 2. **Seguridad**
- ✅ Contraseñas hasheadas con bcryptjs
- ✅ Validación de email y contraseña
- ✅ Verificación de usuarios duplicados

### 3. **AuthContext Actualizado**
- ✅ Funciones async para login/register
- ✅ Manejo de errores mejorado
- ✅ Persistencia en localStorage + base de datos

### 4. **Componentes Actualizados**
- ✅ LoginDialog - Maneja respuestas async
- ✅ RegisterDialog - Maneja respuestas async

## 🗄️ Esquema de Base de Datos

La tabla `users` en el esquema `imperio_royale` tiene:

```typescript
{
  id: uuid (PK)
  username: varchar(50) UNIQUE
  email: varchar(255) UNIQUE
  passwordHash: text
  isAdmin: boolean (default: false)
  createdAt: timestamp
  updatedAt: timestamp
}
```

## 🔐 Usuario Admin

El email `nicho123@gmail.com` automáticamente obtiene privilegios de administrador.

## 🚀 Cómo Usar

### Registro de Usuario
```typescript
const result = await register(username, email, password);
if (result.success) {
  // Usuario registrado y logueado
} else {
  // Mostrar error: result.error
}
```

### Login
```typescript
const result = await login(email, password);
if (result.success) {
  // Usuario logueado
} else {
  // Mostrar error: result.error
}
```

### Logout
```typescript
logout(); // Limpia sesión
```

## 📝 Validaciones

### Registro
- ✅ Username único
- ✅ Email único y válido
- ✅ Contraseña mínimo 6 caracteres
- ✅ Todos los campos requeridos

### Login
- ✅ Email y contraseña requeridos
- ✅ Verificación de contraseña con bcrypt

## 🔄 Flujo de Autenticación

1. **Usuario se registra/loguea**
2. **API valida credenciales**
3. **Si es válido:**
   - Guarda usuario en base de datos (registro)
   - Verifica contraseña hasheada (login)
   - Retorna datos del usuario
4. **AuthContext:**
   - Guarda usuario en estado
   - Persiste en localStorage
5. **Usuario autenticado** ✅

## ⚠️ Notas Importantes

- Las contraseñas NUNCA se guardan en texto plano
- El hash de contraseña usa bcrypt con salt rounds = 10
- Los tokens de sesión se guardan en localStorage
- El admin panel verifica `user.isAdmin` para acceso

## 🐛 Troubleshooting

Si el login/registro no funciona:

1. Verifica que la base de datos esté corriendo
2. Verifica las variables de entorno en `.env.local`
3. Verifica que las migraciones estén aplicadas
4. Revisa la consola del navegador y del servidor para errores

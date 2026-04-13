# Empellón Restaurant

Un sitio web moderno para el restaurante Empellón con sistema de reservas integrado.

## Características

- ✅ Página de inicio con información del restaurante
- ✅ Menú de cartas con platos organizados
- ✅ Sistema de reservas con selección de restaurante, fecha, hora y datos del cliente
- ✅ **Página de confirmación** para revisar todos los datos antes de guardar
- ✅ Lista de reservas guardadas con opción de eliminar
- ✅ Base de datos Supabase para almacenamiento persistente
- ✅ Diseño responsivo y moderno

## Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Supabase

1. Crea una cuenta en [Supabase](https://supabase.com)
2. Crea un nuevo proyecto
3. Ve a Settings > API y copia:
   - Project URL
   - Anon public key

### 3. Variables de entorno

Copia `.env.example` a `.env` y completa:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-anonima
```

### 4. Crear tabla en Supabase

Ejecuta este SQL en el SQL Editor de Supabase:

```sql
CREATE TABLE reservations (
  id SERIAL PRIMARY KEY,
  restaurant TEXT NOT NULL,
  date INTEGER NOT NULL,
  time TEXT NOT NULL,
  guests TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 5. Ejecutar el proyecto

```bash
npm run dev
```

## Estructura del proyecto

```
src/
├── components/
│   ├── Footer.jsx
│   ├── Layout.jsx
│   └── MenuCard.jsx
├── data/
│   └── menuData.js
├── lib/
│   └── supabaseClient.js
├── pages/
│   ├── Cartas.jsx
│   ├── Confirmacion.jsx
│   ├── Home.jsx
│   ├── Reservas.jsx
│   └── ReservasList.jsx
├── App.jsx
└── main.jsx
```

## Funcionalidades

### Reservas
- Selección visual de restaurante
- Calendario interactivo
- Selección de hora
- Formulario de datos del cliente
- **Página de confirmación** para revisar todos los datos antes de guardar
- Guardado automático en base de datos

### Lista de Reservas
- Vista de todas las reservas guardadas
- Información completa de cada reserva
- Opción de eliminar reservas
- Ordenadas por fecha de creación (más recientes primero)

## Tecnologías

- React 18
- React Router
- Supabase (base de datos)
- Vite
- CSS moderno con variables y animaciones
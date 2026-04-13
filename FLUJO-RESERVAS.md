# Flujo de Reservas

## Proceso de reserva paso a paso:

1. **Página de Reservas** (`/reservas`)
   - Seleccionar restaurante (Surco, Miraflores, San Borja)
   - Elegir fecha en el calendario
   - Seleccionar hora disponible
   - Elegir número de comensales
   - Completar datos personales (nombre, email, teléfono)
   - Hacer clic en "📋 Revisar Reserva"

2. **Página de Confirmación** (`/confirmacion`)
   - Revisar todos los datos seleccionados
   - Ver resumen completo de la reserva
   - Opción de "✏️ Editar Reserva" (vuelve al paso 1 con datos preservados)
   - Opción de "✅ Confirmar Reserva" (guarda en base de datos)

3. **Lista de Reservas** (`/reservas-list`)
   - Ver todas las reservas guardadas
   - Eliminar reservas si es necesario
   - Ordenadas por fecha de creación (más recientes primero)

## Navegación:

- Desde cualquier página: enlace "VER RESERVAS" en la cabecera
- Desde reservas: "📋 Revisar Reserva" → Confirmación
- Desde confirmación: "✏️ Editar Reserva" → Reservas (con datos)
- Desde confirmación: "✅ Confirmar Reserva" → Lista de reservas

## Estados preservados:

- Al volver de confirmación a reservas, todos los datos seleccionados se mantienen
- Los datos del formulario se conservan entre navegaciones
- La selección visual del restaurante permanece activa
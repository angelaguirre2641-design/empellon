# 🧪 Prueba de la Página de Confirmación

## Pasos para probar la nueva funcionalidad:

### 1. Verificar que el servidor esté ejecutándose
```bash
npm run dev
```
Deberías ver: `Local: http://localhost:5174/`

### 2. Abrir el navegador
Ve a: http://localhost:5174/

### 3. Navegar a la página de reservas
- Haz clic en "RESERVA" en la navegación superior
- O ve directamente a: http://localhost:5174/reservas

### 4. Completar el formulario de reserva
1. **Seleccionar restaurante**: Haz clic en una de las tarjetas (Surco, Miraflores, San Borja)
2. **Seleccionar fecha**: Haz clic en un día del calendario
3. **Seleccionar hora**: Haz clic en una hora disponible
4. **Seleccionar comensales**: Elige del dropdown
5. **Completar datos personales**:
   - Nombre: Juan Pérez
   - Email: juan@example.com
   - Teléfono: 987654321

### 5. Hacer clic en "📋 Revisar Reserva"
Esto debería llevarte a la página de confirmación en: http://localhost:5174/confirmacion

### 6. Verificar la página de confirmación
Deberías ver:
- Todos los datos que seleccionaste organizados en tarjetas
- Botón "✏️ Editar Reserva" (te lleva de vuelta)
- Botón "✅ Confirmar Reserva" (guarda en la base de datos)

## 🔍 Depuración

Si no funciona:

1. **Abre la consola del navegador** (F12 → Console)
2. **Busca mensajes de error** en rojo
3. **Busca los console.log** que agregamos:
   - "handleSubmit called"
   - "Navigating to confirmation with data"
   - "Confirmacion page loaded with data"

4. **Verifica que estés en la URL correcta** después de hacer clic

## 🚨 Posibles problemas

- **Servidor no ejecutándose**: Asegúrate de que `npm run dev` esté corriendo
- **Puerto equivocado**: Usa http://localhost:5174/ (no 5173)
- **Datos no completos**: Todos los campos del formulario deben estar llenos
- **Cache del navegador**: Prueba Ctrl+F5 para recargar

## 📞 Si aún no funciona

Comparte:
- ¿Qué ves en la consola del navegador?
- ¿En qué URL terminas después de hacer clic en "Revisar Reserva"?
- ¿Aparece algún error en la terminal donde corre `npm run dev`?
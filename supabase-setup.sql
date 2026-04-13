-- Crear tabla de reservas para Empellón Restaurant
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

-- Crear índices para mejor rendimiento
CREATE INDEX idx_reservations_created_at ON reservations(created_at);
CREATE INDEX idx_reservations_restaurant ON reservations(restaurant);
CREATE INDEX idx_reservations_date ON reservations(date);

-- Políticas de seguridad (RLS) - opcional pero recomendado
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

-- Permitir todas las operaciones para usuarios autenticados (ajusta según necesites)
CREATE POLICY "Enable all operations for authenticated users" ON reservations
FOR ALL USING (auth.role() = 'authenticated');

-- O si quieres acceso público para este demo:
CREATE POLICY "Enable all operations for everyone" ON reservations
FOR ALL USING (true);
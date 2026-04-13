import { useState, useEffect } from 'react';
import supabase from '../lib/supabaseClient.js';

function ReservasList() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReservations();
  }, []);

  async function fetchReservations() {
    setLoading(true);
    setError('');

    const { data, error } = await supabase
      .from('reservations')
      .select('*')
      .order('created_at', { ascending: false });

    setLoading(false);

    if (error) {
      console.error(error);
      setError('Error al cargar las reservas.');
      return;
    }

    setReservations(data || []);
  }

  async function deleteReservation(id) {
    if (!confirm('¿Estás seguro de que quieres eliminar esta reserva?')) {
      return;
    }

    const { error } = await supabase
      .from('reservations')
      .delete()
      .eq('id', id);

    if (error) {
      console.error(error);
      alert('Error al eliminar la reserva.');
      return;
    }

    // Actualizar la lista localmente
    setReservations(reservations.filter(res => res.id !== id));
  }

  if (loading) {
    return (
      <div className="reservation-page">
        <section className="hero-header reservation-hero">
          <div className="hero-content container">
            <h1>Reservas Guardadas</h1>
            <p className="hero-copy reservation-copy">Cargando reservas...</p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="reservation-page">
      <section className="hero-header reservation-hero">
        <div className="hero-content container">
          <h1>Reservas Guardadas</h1>
          <p className="hero-copy reservation-copy">
            Lista de todas las reservas realizadas.
          </p>
        </div>
      </section>

      <section className="reservation-section container">
        {error && <p className="form-error">{error}</p>}

        {reservations.length === 0 ? (
          <div className="no-reservations">
            <p>No hay reservas guardadas aún.</p>
          </div>
        ) : (
          <div className="reservations-list">
            {reservations.map((reservation) => (
              <div key={reservation.id} className="reservation-card">
                <div className="reservation-header">
                  <h3>{reservation.name}</h3>
                  <button
                    className="delete-btn"
                    onClick={() => deleteReservation(reservation.id)}
                    title="Eliminar reserva"
                  >
                    ×
                  </button>
                </div>
                <div className="reservation-details">
                  <div className="detail-item">
                    <span className="detail-label">Restaurante:</span>
                    <span className="detail-value">{reservation.restaurant}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Fecha:</span>
                    <span className="detail-value">{reservation.date}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Hora:</span>
                    <span className="detail-value">{reservation.time}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Comensales:</span>
                    <span className="detail-value">{reservation.guests}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Email:</span>
                    <span className="detail-value">{reservation.email}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Teléfono:</span>
                    <span className="detail-value">{reservation.phone}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Creada:</span>
                    <span className="detail-value">
                      {new Date(reservation.created_at).toLocaleString('es-ES')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default ReservasList;
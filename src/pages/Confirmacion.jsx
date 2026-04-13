import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import supabase from '../lib/supabaseClient.js';

function Confirmacion() {
  const location = useLocation();
  const navigate = useNavigate();
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Obtener datos del estado de navegación
  const reservationData = location.state;
  console.log('Confirmacion page loaded with data:', reservationData);

  if (!reservationData) {
    console.log('No reservation data found, redirecting to /reservas');
    // Si no hay datos, redirigir a la página de reservas
    navigate('/reservas');
    return null;
  }

  const {
    selectedRestaurant,
    selectedDate,
    selectedTime,
    selectedGuests,
    formData
  } = reservationData;

  async function handleConfirm() {
    setSubmitError('');
    setSubmitLoading(true);

    const { error } = await supabase.from('reservations').insert([
      {
        restaurant: selectedRestaurant,
        date: selectedDate,
        time: selectedTime,
        guests: selectedGuests,
        name: formData.name,
        email: formData.email,
        phone: formData.phone
      }
    ]);

    setSubmitLoading(false);

    if (error) {
      console.error(error);
      setSubmitError('Error al guardar la reserva. Intenta de nuevo.');
      return;
    }

    // Redirigir a la lista de reservas con mensaje de éxito
    alert(`¡Reserva confirmada para ${selectedRestaurant} el ${selectedDate} a las ${selectedTime}!`);
    navigate('/reservas-list');
  }

  function handleEdit() {
    // Volver a la página de reservas con los datos actuales
    navigate('/reservas', {
      state: {
        selectedRestaurant,
        selectedDate,
        selectedTime,
        selectedGuests,
        formData
      }
    });
  }

  return (
    <div className="reservation-page">
      <section className="hero-header reservation-hero">
        <div className="hero-content container">
          <h1>Confirmar Reserva</h1>
          <p className="hero-copy reservation-copy">
            Revisa los detalles de tu reserva antes de confirmar.
          </p>
        </div>
      </section>

      <section className="reservation-section container">
        <div className="confirmation-card">
          <div className="confirmation-header">
            <h2>Detalles de la Reserva</h2>
          </div>

          <div className="confirmation-details">
            <div className="detail-group">
              <div className="detail-label">🏪 Restaurante</div>
              <div className="detail-value">{selectedRestaurant}</div>
            </div>

            <div className="detail-group">
              <div className="detail-label">📅 Fecha</div>
              <div className="detail-value">{selectedDate} de abril, 2026</div>
            </div>

            <div className="detail-group">
              <div className="detail-label">⏰ Hora</div>
              <div className="detail-value">{selectedTime}</div>
            </div>

            <div className="detail-group">
              <div className="detail-label">👥 Número de Comensales</div>
              <div className="detail-value">{selectedGuests}</div>
            </div>

            <div className="detail-group">
              <div className="detail-label">👤 Nombre Completo</div>
              <div className="detail-value">{formData.name}</div>
            </div>

            <div className="detail-group">
              <div className="detail-label">📧 Correo Electrónico</div>
              <div className="detail-value">{formData.email}</div>
            </div>

            <div className="detail-group">
              <div className="detail-label">📱 Teléfono</div>
              <div className="detail-value">{formData.phone}</div>
            </div>
          </div>

          {submitError && <p className="form-error">{submitError}</p>}

          <div className="confirmation-actions">
            <button
              className="btn-edit"
              onClick={handleEdit}
              disabled={submitLoading}
            >
              ✏️ Editar Reserva
            </button>
            <button
              className="confirm-btn"
              onClick={handleConfirm}
              disabled={submitLoading}
            >
              {submitLoading ? 'Confirmando...' : '✅ Confirmar Reserva'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Confirmacion;
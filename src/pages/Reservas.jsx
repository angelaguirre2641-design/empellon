import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import supabase from '../lib/supabaseClient.js';

const dates = Array.from({ length: 31 }, (_, index) => index + 1);
const restaurantOptions = [
  {
    name: 'Surco',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Miraflores',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'San Borja',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80'
  }
];
const times = [
  '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '19:00',
  '19:30', '20:00', '20:30', '21:00',
  '21:30', '22:00', '22:30', '23:00'
];
const guestOptions = ['1 persona', '2 personas', '3 personas', '4 personas', '5 personas', '6 personas'];

function Reservas() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedRestaurant, setSelectedRestaurant] = useState('Surco');
  const [selectedDate, setSelectedDate] = useState(12);
  const [selectedTime, setSelectedTime] = useState('20:30');
  const [selectedGuests, setSelectedGuests] = useState('2 personas');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Cargar datos del estado de navegación si existen (cuando se vuelve desde confirmación)
  useEffect(() => {
    if (location.state) {
      const {
        selectedRestaurant: restaurant,
        selectedDate: date,
        selectedTime: time,
        selectedGuests: guests,
        formData: data
      } = location.state;

      if (restaurant) setSelectedRestaurant(restaurant);
      if (date) setSelectedDate(date);
      if (time) setSelectedTime(time);
      if (guests) setSelectedGuests(guests);
      if (data) setFormData(data);
    }
  }, [location.state]);

  function handleSubmit(event) {
    event.preventDefault();
    console.log('handleSubmit called');
    console.log('formData:', formData);

    if (!formData.name || !formData.email || !formData.phone) {
      setSubmitError('Por favor completa todos los campos.');
      return;
    }

    setSubmitError('');
    console.log('Navigating to confirmation with data:', {
      selectedRestaurant,
      selectedDate,
      selectedTime,
      selectedGuests,
      formData
    });

    // Navegar a la página de confirmación con todos los datos
    navigate('/confirmacion', {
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
          <h1>Reserva tu Mesa</h1>
          <p className="hero-copy reservation-copy">
            Elige tu restaurante favorito y disfruta de una experiencia única.
          </p>
          <div className="reservation-hero-media">
            <img
              src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80"
              alt="Plato de comida mexicana"
            />
          </div>
          <p className="reservation-step">1. Selecciona tu restaurante</p>
        </div>
      </section>

      <section className="reservation-section container">
        <div className="restaurant-grid">
          {restaurantOptions.map((restaurant) => (
            <article
              key={restaurant.name}
              className={`restaurant-card ${restaurant.name === selectedRestaurant ? 'selected' : ''}`}
              style={{ backgroundImage: `url('${restaurant.image}')` }}
              onClick={() => setSelectedRestaurant(restaurant.name)}
            >
              <p className="restaurant-label">{restaurant.name}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="reservation-form-section container">
        <div className="form-title">2. Elige Fecha</div>

        <div className="reservation-form-grid">
          <div className="calendar-section">
            <div className="calendar-header">
              <div>lu</div>
              <div>ma</div>
              <div>mi</div>
              <div>ju</div>
              <div>vi</div>
              <div>sá</div>
              <div>do</div>
            </div>
            <div className="calendar-body">
              {dates.map((date) => (
                <div
                  key={date}
                  className={`calendar-day ${date === selectedDate ? 'active' : ''}`}
                  onClick={() => setSelectedDate(date)}
                >
                  {date}
                </div>
              ))}
            </div>
          </div>

          <div className="reservation-details">
            <div className="detail-group">
              <div className="detail-label">⏱ Hora de Reserva</div>
              <div className="time-grid">
                {times.map((time) => (
                  <button
                    key={time}
                    type="button"
                    className={`time-btn ${time === selectedTime ? 'active-time' : ''}`}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div className="detail-group">
              <div className="detail-label">👥 Número de Comensales</div>
              <select
                className="guests-select"
                value={selectedGuests}
                onChange={(event) => setSelectedGuests(event.target.value)}
              >
                {guestOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="user-data-section container">
        <div className="form-title">4. Tus Datos</div>

        <form className="user-data-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Nombre completo</label>
            <input
              type="text"
              placeholder="Juan pedro sanchez"
              value={formData.name}
              onChange={(event) => setFormData({ ...formData, name: event.target.value })}
            />
          </div>

          <div className="form-field">
            <label>Correo electrónico</label>
            <input
              type="email"
              placeholder="Juansanchez05@gmail.com"
              value={formData.email}
              onChange={(event) => setFormData({ ...formData, email: event.target.value })}
            />
          </div>

          <div className="form-field">
            <label>Teléfono</label>
            <input
              type="tel"
              placeholder="987436572893"
              value={formData.phone}
              onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
            />
          </div>

          {submitError && <p className="form-error">{submitError}</p>}
          <button className="confirm-btn" type="submit">
            {submitLoading ? 'Procesando...' : '📋 Revisar Reserva'}
          </button>
        </form>
      </section>
    </div>
  );
}

export default Reservas;

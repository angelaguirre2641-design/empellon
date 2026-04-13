// Estado de la reserva
let reservationData = {
  date: '12',
  time: '20:30',
  guests: '2 personas',
  name: '',
  email: '',
  phone: ''
};

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
  initCalendar();
  initTimeButtons();
  initGuestsSelect();
  initFormInputs();
  addAnimations();
});

// Calendario
function initCalendar() {
  const calendarDays = document.querySelectorAll('.calendar-day:not(.empty)');
  calendarDays.forEach(day => {
    day.addEventListener('click', (e) => {
      document.querySelectorAll('.calendar-day.active').forEach(d => d.classList.remove('active'));
      e.target.classList.add('active');
      reservationData.date = e.target.textContent;
      console.log('Fecha seleccionada:', reservationData.date);
    });
  });
}

// Botones de hora
function initTimeButtons() {
  const timeButtons = document.querySelectorAll('.time-btn');
  timeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.time-btn.active-time').forEach(b => b.classList.remove('active-time'));
      e.target.classList.add('active-time');
      reservationData.time = e.target.textContent;
      console.log('Hora seleccionada:', reservationData.time);
    });
  });
}

// Selector de comensales
function initGuestsSelect() {
  const select = document.querySelector('.guests-select');
  if (select) {
    select.addEventListener('change', (e) => {
      reservationData.guests = e.target.value;
      console.log('Comensales:', reservationData.guests);
    });
  }
}

// Campos de formulario
function initFormInputs() {
  const nameInput = document.querySelector('.user-data-form input[type="text"]');
  const emailInput = document.querySelector('.user-data-form input[type="email"]');
  const phoneInput = document.querySelector('.user-data-form input[type="tel"]');

  if (nameInput) {
    nameInput.addEventListener('input', (e) => {
      reservationData.name = e.target.value;
    });
  }

  if (emailInput) {
    emailInput.addEventListener('input', (e) => {
      reservationData.email = e.target.value;
    });
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      reservationData.phone = e.target.value;
    });
  }
}

// Agregar animaciones de entrada
function addAnimations() {
  const sections = document.querySelectorAll('.reservation-form-section, .user-data-section');
  sections.forEach((section, index) => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = `all 0.6s ease ${index * 0.2}s`;
    
    setTimeout(() => {
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
    }, 100);
  });
}

// Función para enviar reserva (opcional)
function submitReservation() {
  if (!reservationData.name || !reservationData.email || !reservationData.phone) {
    alert('Por favor completa todos los campos');
    return;
  }
  
  console.log('Reserva completa:', reservationData);
  alert('¡Reserva confirmada! Nos vemos pronto.');
}

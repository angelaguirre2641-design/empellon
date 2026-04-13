function Home() {
  return (
    <>
      <section className="hero-header home-hero">
        <div className="hero-content container">
          <p className="eyebrow">Cortes, Brasa & Sabores Puros.</p>
          <h1>Bienvenido a EMPELLÓN</h1>
          <p className="hero-copy">
            La brasa de mezquite y la mejor selección de carnes del mundo se encuentran en el corazón del East Village.
          </p>
        </div>
        <div className="hero-overlay" />
      </section>

      <section className="experience-section container">
        <div className="experience-grid">
          <div className="experience-image">
            <img
              src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
              alt="Tacos de pastor"
            />
          </div>
          <div className="experience-text">
            <h2>La Experiencia</h2>
            <p>
              Empellón presenta una reinterpretación moderna de la cocina mexicana con técnicas contemporáneas y un ambiente vibrante.
            </p>
            <p>
              Ubicado en el corazón urbano, nuestro espacio combina energía relajada con detalles cálidos que hacen de cada visita una experiencia inolvidable.
            </p>
          </div>
        </div>
      </section>

      <section className="location-section">
        <div className="location-container container">
          <div className="info-card">
            <div className="card-header">Ubicación</div>
            <p className="address">Sede principal Surco<br />Av. Tomás Marsano 1499</p>
            <div className="hours-title">Horario de atención</div>
            <div className="hours-list">
              <div className="hours-row"><span>Lunes</span><span>16:00 - 22:00</span></div>
              <div className="hours-row"><span>Martes</span><span>16:00 - 23:00</span></div>
              <div className="hours-row"><span>Viernes</span><span>16:00 - 01:00</span></div>
              <div className="hours-row"><span>Sábado</span><span>14:00 - 01:00</span></div>
              <div className="hours-row"><span>Domingo</span><span>13:00 - 22:00</span></div>
            </div>
            <div className="happy-hour">Hora feliz Lunes - Viernes: 16:00 - 18:00</div>
          </div>
          <div className="location-image">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
              alt="Interior del restaurante"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;

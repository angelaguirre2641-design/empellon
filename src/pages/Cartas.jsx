import MenuCard from '../components/MenuCard.jsx';
import menuItems from '../data/menuData.js';

function Cartas() {
  return (
    <>
      <section className="hero-header">
        <div className="hero-content container">
          <p className="eyebrow">Nuestra carta</p>
          <h1>Descubre nuestros cortes y sabores</h1>
          <p className="hero-copy">
            Seleccionamos los mejores ingredientes para cada corte y cada acompañamiento. Disfruta una experiencia gastronómica con precios claros y un estilo elegante.
          </p>
        </div>
        <div className="hero-overlay" />
      </section>

      <section className="cards-section container">
        <div className="section-header">
          <p className="eyebrow">Nuestra carta</p>
          <h2>Descubre nuestros cortes y sabores</h2>
          <p className="section-copy">
            Cada plato está diseñado para resaltar ingredientes frescos, texturas intensas y sabores auténticos.
          </p>
        </div>

        <div className="card-grid">
          {menuItems.map((item) => (
            <MenuCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="philosophy-section">
        <div className="philosophy-grid container">
          <div className="philosophy-image" />
          <div className="philosophy-card">
            <p className="eyebrow accent">Nuestra Filosofía</p>
            <h2>Más que un Steakhouse, un ritual de sabor puro.</h2>
            <p>
              En Empellón entendemos que una gran cena comienza con el respeto al ingrediente. Seleccionamos cortes perfectos para que el fuego haga el resto.
            </p>
            <div className="philosophy-details">
              <div>
                <p className="detail-title">Ubicación</p>
                <p className="detail-copy">East Village, Nueva York</p>
              </div>
              <div>
                <p className="detail-title">Horario Nocturno</p>
                <p className="detail-copy">Diario 16:00 — 01:00</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Cartas;

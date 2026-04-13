function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container container">
        <div className="footer-block footer-brand">
          <h2>EMPELLÓN</h2>
          <p>Reinterpretando la tradición mexicana en el corazón de Manhattan. Visítanos para una experiencia culinaria única.</p>
          <div className="footer-socials">
            <a href="#" aria-label="Twitter">Twitter</a>
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="Instagram">Instagram</a>
          </div>
        </div>
        <div className="footer-block footer-nav">
          <h3>Navegación</h3>
          <a href="#">Menú</a>
          <a href="#">Reserva</a>
          <a href="#">Contactos</a>
        </div>
        <div className="footer-block footer-newsletter">
          <h3>Boletín</h3>
          <form className="newsletter-form">
            <input type="email" placeholder="Tu correo" aria-label="Correo" />
            <button type="submit">Enviar</button>
          </form>
        </div>
        <div className="footer-block footer-contact">
          <h3>Contacto</h3>
          <p>(212) 367-0999</p>
          <p>info@empellon.com</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

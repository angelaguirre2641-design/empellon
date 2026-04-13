function MenuCard({ title, description, price, type, image }) {
  return (
    <article className="menu-card">
      <div className="card-image" style={{ backgroundImage: `url('${image}')` }} />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="card-footer">
          <span className="price">{price}</span>
          <span className="dish-type">{type}</span>
        </div>
      </div>
    </article>
  );
}

export default MenuCard;

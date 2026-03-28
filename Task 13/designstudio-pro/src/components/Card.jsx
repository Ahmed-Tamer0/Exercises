const Card = ({ image, title, description, buttonText }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm border-0">
        <img src={image} className="card-img-top rounded-top" alt={title} style={{ height: '200px', objectFit: 'cover' }} />
        <div className="card-body text-center p-4">
          <h5 className="card-title fw-bold">{title}</h5>
          <p className="card-text text-muted small">{description}</p>
          <button className="btn btn-primary rounded-pill px-4 mt-2">{buttonText}</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
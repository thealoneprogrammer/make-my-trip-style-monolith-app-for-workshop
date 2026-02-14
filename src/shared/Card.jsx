import React from 'react';

const Card = ({ title, subtitle, price, image, onBook, children }) => {
  console.log(`📇 Card component rendered: ${title}`);

  return (
    <div className="card">
      {image && (
        <div className="card-image">
          <img src={image} alt={title} />
        </div>
      )}
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
        {children}
        {price && (
          <div className="card-footer">
            <div className="price">₹{price}</div>
            {onBook && (
              <button className="btn btn-primary" onClick={onBook}>
                Book Now
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;

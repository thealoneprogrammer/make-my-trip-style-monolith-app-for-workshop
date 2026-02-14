import React, { useState } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import Card from '../shared/Card';
import Button from '../shared/Button';

const Offers = () => {
  // PROBLEM: Offers component also re-renders on unrelated state changes
  console.log('🎁 Offers Component Rendered');

  const { addNotification, addToCart } = useGlobalContext();
  
  const [offers] = useState([
    { id: 1, title: 'FLAT 30% OFF on Flights', code: 'FLY30', description: 'Book domestic flights and save big', discount: 30, type: 'flight' },
    { id: 2, title: 'Hotel Stay at 40% OFF', code: 'HOTEL40', description: 'Luxury hotels at affordable prices', discount: 40, type: 'hotel' },
    { id: 3, title: 'Train Tickets - 20% Cashback', code: 'TRAIN20', description: 'Travel by train and get cashback', discount: 20, type: 'train' },
    { id: 4, title: 'Cab Rides - Flat ₹200 OFF', code: 'CAB200', description: 'On rides above ₹500', discount: 200, type: 'cab' },
    { id: 5, title: 'Weekend Getaway Package', code: 'WEEKEND', description: 'Flight + Hotel combo offer', discount: 25, type: 'combo' },
  ]);

  const handleApplyOffer = (offer) => {
    addNotification(`Offer ${offer.code} applied!`, 'success');
  };

  return (
    <div className="feature-module">
      <h2 className="feature-title">🎁 Special Offers</h2>
      
      <div className="offers-banner">
        <h3>🔥 Hot Deals & Discounts</h3>
        <p>Save more on your travels with exclusive offers!</p>
      </div>

      <div className="results">
        <div className="card-grid">
          {offers.map(offer => (
            <Card
              key={offer.id}
              title={offer.title}
              subtitle={offer.description}
            >
              <div className="offer-details">
                <div className="offer-code">
                  <strong>Code:</strong> <span className="code-badge">{offer.code}</span>
                </div>
                <div className="offer-discount">
                  <strong>
                    {typeof offer.discount === 'number' && offer.discount > 100 
                      ? `₹${offer.discount} OFF` 
                      : `${offer.discount}% OFF`}
                  </strong>
                </div>
                <Button variant="secondary" onClick={() => handleApplyOffer(offer)}>
                  Apply Offer
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="terms-section">
        <h4>Terms & Conditions</h4>
        <ul>
          <li>Offers valid for limited period</li>
          <li>Cannot be combined with other offers</li>
          <li>Subject to availability</li>
        </ul>
      </div>
    </div>
  );
};

export default Offers;

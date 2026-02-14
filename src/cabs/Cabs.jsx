import React, { useState } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import Card from '../shared/Card';
import Button from '../shared/Button';

const Cabs = () => {
  // PROBLEM: Cabs component re-renders on every global state change
  console.log('🚕 Cabs Component Rendered');

  const { searchFilters, updateSearchFilters, addToCart, addNotification } = useGlobalContext();
  
  const [cabs] = useState([
    { id: 1, type: 'Sedan', brand: 'Swift Dzire', seats: 4, price: 12, perKm: true, features: 'AC, Music' },
    { id: 2, type: 'SUV', brand: 'Innova Crysta', seats: 7, price: 18, perKm: true, features: 'AC, Music, Large Boot' },
    { id: 3, type: 'Hatchback', brand: 'WagonR', seats: 4, price: 9, perKm: true, features: 'AC' },
    { id: 4, type: 'Luxury', brand: 'Mercedes E-Class', seats: 4, price: 35, perKm: true, features: 'Premium AC, Luxury Seats' },
  ]);

  const handleBookCab = (cab) => {
    addToCart({ type: 'cab', ...cab });
    addNotification(`${cab.type} cab booked`, 'success');
  };

  return (
    <div className="feature-module">
      <h2 className="feature-title">🚕 Book Cabs</h2>
      
      <div className="search-section">
        <div className="search-inputs">
          <input
            type="text"
            placeholder="Pick-up Location"
            value={searchFilters.origin}
            onChange={(e) => updateSearchFilters({ origin: e.target.value })}
            className="input"
          />
          <input
            type="text"
            placeholder="Drop Location"
            value={searchFilters.destination}
            onChange={(e) => updateSearchFilters({ destination: e.target.value })}
            className="input"
          />
          <input
            type="datetime-local"
            value={searchFilters.date}
            onChange={(e) => updateSearchFilters({ date: e.target.value })}
            className="input"
          />
          <select
            value={searchFilters.cabType}
            onChange={(e) => updateSearchFilters({ cabType: e.target.value })}
            className="input"
          >
            <option value="hatchback">Hatchback</option>
            <option value="sedan">Sedan</option>
            <option value="suv">SUV</option>
            <option value="luxury">Luxury</option>
          </select>
        </div>
        <Button variant="primary">Search Cabs</Button>
      </div>

      <div className="results">
        <h3>Available Cabs</h3>
        <div className="card-grid">
          {cabs.map(cab => (
            <Card
              key={cab.id}
              title={`${cab.type} - ${cab.brand}`}
              subtitle={`${cab.seats} Seats • ${cab.features}`}
              price={cab.price}
              onBook={() => handleBookCab(cab)}
            >
              <p className="cab-price">₹{cab.price}/km</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cabs;

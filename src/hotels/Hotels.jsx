import React, { useState } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import Card from '../shared/Card';
import Button from '../shared/Button';

const Hotels = () => {
  // PROBLEM: Hotels re-renders when user switches to Flights tab
  console.log('🏨 Hotels Component Rendered');

  const { searchFilters, updateSearchFilters, addToCart, addNotification } = useGlobalContext();
  
  const [hotels] = useState([
    { id: 1, name: 'Taj Hotel', location: 'Mumbai', rating: 5, price: 8500, amenities: 'Pool, Spa, WiFi' },
    { id: 2, name: 'Oberoi Grand', location: 'Mumbai', rating: 5, price: 9200, amenities: 'Pool, Gym, Restaurant' },
    { id: 3, name: 'Lemon Tree Hotel', location: 'Mumbai', rating: 4, price: 4500, amenities: 'WiFi, Breakfast' },
    { id: 4, name: 'Ginger Hotel', location: 'Mumbai', rating: 3, price: 2800, amenities: 'WiFi, AC' },
  ]);

  const handleBookHotel = (hotel) => {
    addToCart({ type: 'hotel', ...hotel });
    addNotification(`Hotel ${hotel.name} added to cart`, 'success');
  };

  return (
    <div className="feature-module">
      <h2 className="feature-title">🏨 Book Hotels</h2>
      
      <div className="search-section">
        <div className="search-inputs">
          <input
            type="text"
            placeholder="City or Hotel Name"
            value={searchFilters.destination}
            onChange={(e) => updateSearchFilters({ destination: e.target.value })}
            className="input"
          />
          <input
            type="date"
            placeholder="Check-in"
            value={searchFilters.date}
            onChange={(e) => updateSearchFilters({ date: e.target.value })}
            className="input"
          />
          <select
            value={searchFilters.hotelRating}
            onChange={(e) => updateSearchFilters({ hotelRating: e.target.value })}
            className="input"
          >
            <option value="3">3+ Star</option>
            <option value="4">4+ Star</option>
            <option value="5">5 Star</option>
          </select>
        </div>
        <Button variant="primary">Search Hotels</Button>
      </div>

      <div className="results">
        <h3>Available Hotels</h3>
        <div className="card-grid">
          {hotels.map(hotel => (
            <Card
              key={hotel.id}
              title={hotel.name}
              subtitle={`${hotel.location} • ${'⭐'.repeat(hotel.rating)}`}
              price={hotel.price}
              onBook={() => handleBookHotel(hotel)}
            >
              <p className="amenities">{hotel.amenities}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hotels;

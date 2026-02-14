import React, { useState } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import Card from '../shared/Card';
import Button from '../shared/Button';

const Flights = () => {
  // PROBLEM: This component re-renders whenever ANY global state changes
  // Even if it only needs cart and searchFilters
  console.log('✈️ Flights Component Rendered');

  const { searchFilters, updateSearchFilters, addToCart, addNotification } = useGlobalContext();
  
  const [flights] = useState([
    { id: 1, airline: 'Air India', from: 'Delhi', to: 'Mumbai', departure: '08:00', arrival: '10:30', price: 4500 },
    { id: 2, airline: 'IndiGo', from: 'Delhi', to: 'Mumbai', departure: '10:15', arrival: '12:45', price: 3800 },
    { id: 3, airline: 'SpiceJet', from: 'Delhi', to: 'Mumbai', departure: '14:30', arrival: '17:00', price: 3200 },
    { id: 4, airline: 'Vistara', from: 'Delhi', to: 'Mumbai', departure: '18:00', arrival: '20:30', price: 5200 },
  ]);

  const handleBookFlight = (flight) => {
    addToCart({ type: 'flight', ...flight });
    addNotification(`Flight to ${flight.to} added to cart`, 'success');
  };

  return (
    <div className="feature-module">
      <h2 className="feature-title">✈️ Book Flights</h2>
      
      <div className="search-section">
        <div className="search-inputs">
          <input
            type="text"
            placeholder="From"
            value={searchFilters.origin}
            onChange={(e) => updateSearchFilters({ origin: e.target.value })}
            className="input"
          />
          <input
            type="text"
            placeholder="To"
            value={searchFilters.destination}
            onChange={(e) => updateSearchFilters({ destination: e.target.value })}
            className="input"
          />
          <input
            type="date"
            value={searchFilters.date}
            onChange={(e) => updateSearchFilters({ date: e.target.value })}
            className="input"
          />
          <select
            value={searchFilters.passengers}
            onChange={(e) => updateSearchFilters({ passengers: e.target.value })}
            className="input"
          >
            <option value="1">1 Passenger</option>
            <option value="2">2 Passengers</option>
            <option value="3">3 Passengers</option>
            <option value="4">4+ Passengers</option>
          </select>
        </div>
        <Button variant="primary">Search Flights</Button>
      </div>

      <div className="results">
        <h3>Available Flights</h3>
        <div className="card-grid">
          {flights.map(flight => (
            <Card
              key={flight.id}
              title={`${flight.airline} - ${flight.from} to ${flight.to}`}
              subtitle={`${flight.departure} - ${flight.arrival}`}
              price={flight.price}
              onBook={() => handleBookFlight(flight)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Flights;

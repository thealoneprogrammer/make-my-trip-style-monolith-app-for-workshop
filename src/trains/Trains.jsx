import React, { useState } from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import Card from '../shared/Card';
import Button from '../shared/Button';

const Trains = () => {
  // PROBLEM: Trains component re-renders unnecessarily
  console.log('🚂 Trains Component Rendered');

  const { searchFilters, updateSearchFilters, addToCart, addNotification } = useGlobalContext();
  
  const [trains] = useState([
    { id: 1, name: 'Rajdhani Express', from: 'Delhi', to: 'Mumbai', departure: '16:30', arrival: '08:15', class: 'AC 1st', price: 2800 },
    { id: 2, name: 'Shatabdi Express', from: 'Delhi', to: 'Mumbai', departure: '06:00', arrival: '22:30', class: 'AC Chair', price: 1500 },
    { id: 3, name: 'Duronto Express', from: 'Delhi', to: 'Mumbai', departure: '22:15', arrival: '14:00', class: 'AC 2nd', price: 2000 },
    { id: 4, name: 'Garib Rath', from: 'Delhi', to: 'Mumbai', departure: '19:00', arrival: '10:45', class: 'AC 3rd', price: 1200 },
  ]);

  const handleBookTrain = (train) => {
    addToCart({ type: 'train', ...train });
    addNotification(`Train ${train.name} added to cart`, 'success');
  };

  return (
    <div className="feature-module">
      <h2 className="feature-title">🚂 Book Trains</h2>
      
      <div className="search-section">
        <div className="search-inputs">
          <input
            type="text"
            placeholder="From Station"
            value={searchFilters.origin}
            onChange={(e) => updateSearchFilters({ origin: e.target.value })}
            className="input"
          />
          <input
            type="text"
            placeholder="To Station"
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
            value={searchFilters.class}
            onChange={(e) => updateSearchFilters({ class: e.target.value })}
            className="input"
          >
            <option value="sleeper">Sleeper</option>
            <option value="ac3">AC 3 Tier</option>
            <option value="ac2">AC 2 Tier</option>
            <option value="ac1">AC 1st Class</option>
          </select>
        </div>
        <Button variant="primary">Search Trains</Button>
      </div>

      <div className="results">
        <h3>Available Trains</h3>
        <div className="card-grid">
          {trains.map(train => (
            <Card
              key={train.id}
              title={train.name}
              subtitle={`${train.from} to ${train.to} • ${train.departure} - ${train.arrival}`}
              price={train.price}
              onBook={() => handleBookTrain(train)}
            >
              <p className="train-class">Class: {train.class}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Trains;

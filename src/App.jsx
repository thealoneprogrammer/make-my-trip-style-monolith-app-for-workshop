import React from 'react';
import { GlobalProvider, useGlobalContext } from './context/GlobalContext';
import Flights from './flights/Flights';
import Hotels from './hotels/Hotels';
import Trains from './trains/Trains';
import Cabs from './cabs/Cabs';
import Offers from './offers/Offers';
import './App.css';

// PROBLEM: All features are imported directly into one massive component
// No code splitting, no lazy loading, everything loads at once

const AppContent = () => {
  // PROBLEM: Using global context here causes re-render of entire app
  console.log('🏠 App Component Rendered');

  const { 
    activeTab, 
    switchTab, 
    cart, 
    user, 
    theme, 
    toggleTheme,
    notifications,
    login,
    logout 
  } = useGlobalContext();

  // PROBLEM: When activeTab changes, EVERYTHING re-renders
  // Even the components that are not displayed
  const renderActiveFeature = () => {
    console.log(`📍 Rendering feature: ${activeTab}`);
    
    switch (activeTab) {
      case 'flights':
        return <Flights />;
      case 'hotels':
        return <Hotels />;
      case 'trains':
        return <Trains />;
      case 'cabs':
        return <Cabs />;
      case 'offers':
        return <Offers />;
      default:
        return <Flights />;
    }
  };

  return (
    <div className={`app ${theme}`}>
      {/* Header with navigation */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <h1>🧳 MakeMyTrip</h1>
            <span className="subtitle">Monolithic Edition</span>
          </div>
          
          <nav className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === 'flights' ? 'active' : ''}`}
              onClick={() => switchTab('flights')}
            >
              ✈️ Flights
            </button>
            <button
              className={`nav-tab ${activeTab === 'hotels' ? 'active' : ''}`}
              onClick={() => switchTab('hotels')}
            >
              🏨 Hotels
            </button>
            <button
              className={`nav-tab ${activeTab === 'trains' ? 'active' : ''}`}
              onClick={() => switchTab('trains')}
            >
              🚂 Trains
            </button>
            <button
              className={`nav-tab ${activeTab === 'cabs' ? 'active' : ''}`}
              onClick={() => switchTab('cabs')}
            >
              🚕 Cabs
            </button>
            <button
              className={`nav-tab ${activeTab === 'offers' ? 'active' : ''}`}
              onClick={() => switchTab('offers')}
            >
              🎁 Offers
            </button>
          </nav>

          <div className="header-actions">
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            
            <div className="cart-icon">
              🛒 <span className="cart-count">{cart.length}</span>
            </div>
            
            {user.isLoggedIn ? (
              <div className="user-section">
                <span className="user-name">👤 {user.name}</span>
                <button className="btn-small" onClick={logout}>Logout</button>
              </div>
            ) : (
              <button 
                className="btn-small" 
                onClick={() => login('John Doe', 'john@example.com')}
              >
                Login
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="notifications">
          {notifications.slice(-3).map(notif => (
            <div key={notif.id} className={`notification ${notif.type}`}>
              {notif.message}
            </div>
          ))}
        </div>
      )}

      {/* Main Content Area */}
      <main className="main-content">
        <div className="container">
          {/* PROBLEM: All components render even when not visible */}
          {renderActiveFeature()}
        </div>
      </main>

      {/* Cart Summary Sidebar */}
      <div className={`cart-sidebar ${cart.length > 0 ? 'visible' : ''}`}>
        <h3>Your Cart ({cart.length})</h3>
        {cart.length === 0 ? (
          <p className="empty-cart">Cart is empty</p>
        ) : (
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="cart-item-icon">
                  {item.type === 'flight' && '✈️'}
                  {item.type === 'hotel' && '🏨'}
                  {item.type === 'train' && '🚂'}
                  {item.type === 'cab' && '🚕'}
                </div>
                <div className="cart-item-details">
                  <strong>{item.airline || item.name || item.brand || 'Item'}</strong>
                  <span>₹{item.price}</span>
                </div>
              </div>
            ))}
            <div className="cart-total">
              <strong>Total: ₹{cart.reduce((sum, item) => sum + item.price, 0)}</strong>
            </div>
            <button className="btn btn-primary btn-block">Proceed to Checkout</button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>⚠️ This is an intentionally monolithic application for educational purposes</p>
          <p className="footer-problems">
            <strong>Problems Demonstrated:</strong>
            <br />
            • Single bundle (no code splitting)
            <br />
            • Global state causes full app re-renders
            <br />
            • Tight coupling between modules
            <br />
            • All teams must deploy together
            <br />
            • One broken feature breaks entire app
          </p>
        </div>
      </footer>
    </div>
  );
};

// Root App component wrapped with GlobalProvider
function App() {
  return (
    <GlobalProvider>
      <AppContent />
    </GlobalProvider>
  );
}

export default App;

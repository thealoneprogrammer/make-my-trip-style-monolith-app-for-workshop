import React, { createContext, useContext, useState } from 'react';

// INTENTIONAL ANTI-PATTERN: One massive global context
// All state changes cause all consumers to re-render
const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  // User state
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    isLoggedIn: false
  });

  // Shopping cart state
  const [cart, setCart] = useState([]);

  // Date selection state
  const [selectedDates, setSelectedDates] = useState({
    from: '',
    to: ''
  });

  // Search filters state (shared across all features)
  const [searchFilters, setSearchFilters] = useState({
    origin: '',
    destination: '',
    date: '',
    passengers: 1,
    class: 'economy',
    cabType: 'sedan',
    hotelRating: 3
  });

  // Active tab state - changing this causes EVERYTHING to re-render
  const [activeTab, setActiveTab] = useState('flights');

  // Notifications state
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Welcome to MakeMyTrip!', type: 'info' }
  ]);

  // Theme state
  const [theme, setTheme] = useState('light');

  // Helper functions that modify global state
  const addToCart = (item) => {
    console.log('🛒 Adding to cart - causes global re-render');
    setCart([...cart, { ...item, id: Date.now() }]);
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateSearchFilters = (filters) => {
    console.log('🔍 Updating search filters - causes global re-render');
    setSearchFilters({ ...searchFilters, ...filters });
  };

  const switchTab = (tab) => {
    console.log(`🔄 Switching tab to ${tab} - causes FULL APP re-render`);
    setActiveTab(tab);
  };

  const addNotification = (message, type = 'info') => {
    setNotifications([
      ...notifications,
      { id: Date.now(), message, type }
    ]);
  };

  const toggleTheme = () => {
    console.log('🎨 Toggling theme - causes global re-render');
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const login = (name, email) => {
    setUser({ name, email, isLoggedIn: true });
    addNotification(`Welcome back, ${name}!`, 'success');
  };

  const logout = () => {
    setUser({ name: '', email: '', isLoggedIn: false });
    setCart([]);
    addNotification('Logged out successfully', 'info');
  };

  // PROBLEM: All of this state is bundled together
  // Any change to any part causes all consumers to re-render
  const value = {
    // State
    user,
    cart,
    selectedDates,
    searchFilters,
    activeTab,
    notifications,
    theme,
    
    // Actions
    setUser,
    addToCart,
    removeFromCart,
    setSelectedDates,
    updateSearchFilters,
    switchTab,
    addNotification,
    toggleTheme,
    login,
    logout
  };

  return (
    <GlobalContext.Provider value={value}>
      {children}
    </GlobalContext.Provider>
  );
};

// Custom hook to use the global context
export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobalContext must be used within GlobalProvider');
  }
  return context;
};

export default GlobalContext;

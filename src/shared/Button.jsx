import React from 'react';
import { useGlobalContext } from '../context/GlobalContext';

const Button = ({ children, onClick, variant = 'primary', disabled = false }) => {
  // PROBLEM: Even this simple button re-renders on any global state change
  console.log('🔘 Button component rendered');

  return (
    <button
      className={`btn btn-${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;

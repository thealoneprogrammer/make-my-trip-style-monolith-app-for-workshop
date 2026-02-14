import React from 'react';
import { useGlobalContext } from '../context/GlobalContext';

const SearchBar = ({ placeholder = 'Search...' }) => {
  // PROBLEM: SearchBar re-renders when ANY global state changes
  console.log('🔍 SearchBar component rendered');
  
  const { searchFilters, updateSearchFilters } = useGlobalContext();

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder={placeholder}
        value={searchFilters.origin}
        onChange={(e) => updateSearchFilters({ origin: e.target.value })}
        className="search-input"
      />
    </div>
  );
};

export default SearchBar;

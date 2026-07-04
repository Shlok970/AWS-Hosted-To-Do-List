/**
 * SearchBar.js — Task Search Input Component
 *
 * A simple search input that lets users filter tasks by title.
 * Calls the onChange callback on every keystroke so the parent
 * can update the task list in real-time.
 *
 * Props:
 *   value    - Current search term (controlled input)
 *   onChange - Callback function called with the new search value
 */

import React from 'react';
import './SearchBar.css';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="search-bar" id="search-bar">
      {/* Search icon using Unicode emoji */}
      <span className="search-bar-icon">🔍</span>

      {/* Search input — controlled by parent component */}
      <input
        type="text"
        id="search-bar-input"
        className="search-bar-input"
        placeholder="Search tasks by title..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;

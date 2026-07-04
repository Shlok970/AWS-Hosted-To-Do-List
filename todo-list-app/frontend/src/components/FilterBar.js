/**
 * FilterBar.js — Task Status Filter Component
 *
 * Provides three filter buttons: All, Pending, Completed.
 * Only one filter can be active at a time. The active button
 * is highlighted with a blue background.
 *
 * Props:
 *   activeFilter - Currently selected filter value ("", "Pending", "Completed")
 *   onChange      - Callback function called with the new filter value
 */

import React from 'react';
import './FilterBar.css';

const FilterBar = ({ activeFilter, onChange }) => {
  // Define the available filter options
  const filters = [
    { label: 'All', value: '' },           // Empty string = no filter
    { label: 'Pending', value: 'Pending' },
    { label: 'Completed', value: 'Completed' },
  ];

  return (
    <div className="filter-bar" id="filter-bar">
      {filters.map((filter) => (
        <button
          key={filter.value}
          id={`filter-btn-${filter.label.toLowerCase()}`}
          className={`filter-btn ${activeFilter === filter.value ? 'filter-btn-active' : ''}`}
          onClick={() => onChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;

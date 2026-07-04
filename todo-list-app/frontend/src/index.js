/**
 * index.js — React 18 Entry Point
 * 
 * This is the very first JavaScript file that runs.
 * It mounts our <App /> component into the "root" div in public/index.html.
 * We use React 18's createRoot API for concurrent rendering support.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';  // Global styles applied to every page
import App from './App'; // Our main application component

// Grab the root DOM element where React will render
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App inside React.StrictMode for development warnings
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

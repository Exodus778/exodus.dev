import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './developer/portfolio.css';
import './developer/demos.css';
import './developer/refinements.css';
import './developer/heroCards.css';
import './developer/stack.css';
import './developer/dark.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

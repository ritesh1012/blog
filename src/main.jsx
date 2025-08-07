import React from 'react'
import ReactDOM from 'react-dom/client';
import App from './App'; // This is where your routing logic lives
import './assets/index.css'; // Optional, if you're using Tailwind or global styles

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

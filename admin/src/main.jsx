import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // ✅ Import BrowserRouter
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css'; // ✅ Tailwind or global styles

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No root element found. Ensure <div id="root"></div> exists in index.html.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter> {/* ✅ Router context for react-router-dom */}
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);

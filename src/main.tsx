import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { GymProvider } from './context/GymContext';
import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <GymProvider>
        <App />
      </GymProvider>
    </BrowserRouter>
  </StrictMode>
);
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/anton/400.css';
import '@fontsource/permanent-marker/400.css';
import '@fontsource/archivo/400.css';
import '@fontsource/archivo/700.css';
import './config/theme.css';
import './styles/base.css';
import './styles/components.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
import './styles.css';
import App from './App';
import { registerSW } from 'virtual:pwa-register';
import { isNativeApp } from './lib/native';

// Lets :active styles (the card press) work on iOS Safari.
document.addEventListener('touchstart', () => undefined, { passive: true });

// The website works offline through a service worker; the App Store app has
// everything inside it already.
if (import.meta.env.PROD && !isNativeApp()) registerSW({ immediate: true });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

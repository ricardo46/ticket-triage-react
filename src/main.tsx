// src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import App from './App.tsx';

const rootEl = document.getElementById('root')!;

// Start MSW only in dev
if (import.meta.env.DEV) {
  const { worker } = await import('./mocks/browser');
  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: { url: '/mockServiceWorker.js' },
  });
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>
);

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { setupClientMockApi } from './mockApi.ts';

// Initialize the local client-side API mock layer to prevent any network or CORS connection issues
setupClientMockApi();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);


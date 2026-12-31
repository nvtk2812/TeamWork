import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './styles/tokens.css';
import { App } from './app/App.tsx';

const rootElement = document.getElementById('root');

if (rootElement === null) {
  throw new Error('Không tìm thấy phần tử #root để khởi chạy workTeam.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

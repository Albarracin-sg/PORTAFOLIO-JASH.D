import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { ModeProvider } from './context/ModeContext.tsx';

createRoot(document.getElementById('root')!).render(
  <ModeProvider>
    <App />
  </ModeProvider>,
);

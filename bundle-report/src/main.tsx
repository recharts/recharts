import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RechartsThemeProvider, autoTheme } from 'recharts';
import { App } from './App';
import './styles.css';

const root = document.getElementById('root');
if (root != null) {
  createRoot(root).render(
    <StrictMode>
      {/* autoTheme follows the page's color-scheme, which follows the system setting. */}
      <RechartsThemeProvider value={autoTheme}>
        <App />
      </RechartsThemeProvider>
    </StrictMode>,
  );
}

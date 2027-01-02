import { createRoot } from 'react-dom/client';

import App from './App';
import { LangProvider } from '@/lib/i18n';
import { ErrorBoundary } from '@/components/error-boundary';

import './index.css';

createRoot(document.getElementById('root')!, {
  // Keeps caught errors off reportError(), which would raise the dev overlay.
  onCaughtError: (error, errorInfo) => {
    console.error(error, errorInfo.componentStack);
  },
}).render(
  <LangProvider>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </LangProvider>,
);

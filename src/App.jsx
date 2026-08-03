import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import store from './app/store';
import AppRouter from './routes/AppRouter';
import ErrorBoundary from './components/ui/ErrorBoundary';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <ErrorBoundary message="The application encountered an unexpected error. Please reload the page.">
          <AppRouter />
        </ErrorBoundary>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: { borderRadius: '10px', fontSize: '14px' },
          }}
        />
      </BrowserRouter>
    </Provider>
  );
}

export default App;

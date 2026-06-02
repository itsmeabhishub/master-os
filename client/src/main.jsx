import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import { store } from './app/store.js'
import './styles/globals.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <App />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#161b22',
              color: '#e8edf3',
              border: '1px solid #2a3441',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '13px',
            },
            success: { iconTheme: { primary: '#10b981', secondary: '#0a0d12' } },
            error:   { iconTheme: { primary: '#ef4444', secondary: '#0a0d12' } },
          }}
        />
      </QueryClientProvider>
    </Provider>
  </React.StrictMode>,
)

import { QueryClientProvider } from '@tanstack/react-query';
import { AlertTriangle, Check, Info } from 'lucide-react';
import { Toaster } from 'sonner';
import { queryClient } from './query-client';
import { Router } from './router';
import './app.css';

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster
        richColors
        position="top-right"
        closeButton
        icons={{
          success: <Check className="size-4 text-green-600" />,
          warning: <AlertTriangle className="size-4 text-orange-500" />,
          error: <Info className="size-4 text-red-600" />,
        }}
      />
    </QueryClientProvider>
  );
}

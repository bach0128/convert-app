import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { getErrorMessage } from '@/lib/error';
import { toastNotification } from '@/lib/toast';

declare module '@tanstack/react-query' {
  interface Register {
    queryMeta: {
      /** Don't show the global error toast for this query. */
      skipErrorToast?: boolean;
    };
    mutationMeta: {
      /** Shown as a success toast after the mutation succeeds. */
      successMessage?: string;
      /** Don't show the global error toast for this mutation. */
      skipErrorToast?: boolean;
    };
  }
}

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (query.meta?.skipErrorToast) return;
      toastNotification(getErrorMessage(error), 'error');
    },
  }),
  mutationCache: new MutationCache({
    onSuccess: (_data, _variables, _context, mutation) => {
      const message = mutation.meta?.successMessage;
      if (message) toastNotification(message, 'success');
    },
    onError: (error, _variables, _context, mutation) => {
      if (mutation.meta?.skipErrorToast) return;
      toastNotification(getErrorMessage(error), 'error');
    },
  }),
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 60 * 1000,
    },
    mutations: {
      retry: 0,
    },
  },
});

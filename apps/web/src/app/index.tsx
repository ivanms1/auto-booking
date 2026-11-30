import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CookiesProvider, Cookies } from 'react-cookie';
import { Notifications } from '@mantine/notifications';
import axios from 'axios';
import routerPath from '@/router/routes';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import { request } from '@/utils/request';
import { notifySessionChange, subscribeToSessionChanges } from '@/utils/authSession';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: (failureCount, error) => {
        if (
          axios.isAxiosError(error) &&
          error.response?.status &&
          error.response.status >= 400 &&
          error.response.status < 500
        ) {
          return false;
        }

        return failureCount < 3;
      },
    },
  },
});

const cookies = new Cookies();

subscribeToSessionChanges(() => {
  queryClient.clear();

  const token = new Cookies().get('accessToken') as string | undefined;

  if (token) {
    window.location.reload();
  } else if (window.location.pathname !== '/login') {
    window.location.replace('/login');
  }
});

let redirecting = false;

request.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      !error.config?.url?.includes('/auth/login')
    ) {
      cookies.remove('accessToken', { path: '/' });
      queryClient.clear();
      notifySessionChange();

      if (!redirecting && window.location.pathname !== '/login') {
        redirecting = true;
        window.location.replace('/login');
      }
    }

    return Promise.reject(
      error instanceof Error ? error : new Error('Unknown request error')
    );
  }
);

const TOAST_AUTOCLOSE = 5000;

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CookiesProvider defaultSetOptions={{ path: '/' }}>
        <MantineProvider>
          <Notifications autoClose={TOAST_AUTOCLOSE} position='top-center' />
          <RouterProvider
            fallbackElement={<p>Initial Load...</p>}
            router={routerPath}
          />
        </MantineProvider>
      </CookiesProvider>
    </QueryClientProvider>
  );
}

export default App;

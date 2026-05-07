/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { SubscriptionProvider } from './contexts/SubscriptionContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { AppLayout } from './components/layout/AppLayout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Activity from './pages/Activity';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Upgrade from './pages/Upgrade';
import { Toaster } from '@/components/ui/sonner';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/onboarding',
    element: <Onboarding />,
  },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/explore',
        element: <Explore />,
      },
      {
        path: '/activity',
        element: <Activity />,
      },
      {
        path: '/profile',
        element: <Profile />,
      },
      {
        path: '/upgrade',
        element: <Upgrade />,
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);

export default function App() {
  return (
    <AuthProvider>
      <SubscriptionProvider>
        <NotificationProvider>
          <RouterProvider router={router} />
          <Toaster position="bottom-right" />
        </NotificationProvider>
      </SubscriptionProvider>
    </AuthProvider>
  );
}

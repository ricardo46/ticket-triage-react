// src/app/router.tsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { TicketsPage } from '../pages/ticketsPage';

// import TicketDetailPage from '@/features/tickets/TicketDetailPage';

// You can add more pages later (e.g. Settings, Login, etc.)

const router = createBrowserRouter([
  {
    path: '/',
    element: <TicketsPage />,
  },
  //   {
  //     path: '/tickets/:id',
  //     element: <TicketDetailPage />,
  //   },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}

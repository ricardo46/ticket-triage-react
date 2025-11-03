import { useEffect, useState } from 'react';
import { getTickets } from '../api/tickets';
import LoadingSpinner from '../components/shared/loadingSpinner';
import type { Ticket, TicketResponse } from '../types/tickets';
import TicketItem from '../components/ticket/ticketItem';

export const TicketsPage = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const { results }: TicketResponse = await getTickets({ page: 1, pageSize: 10 });
        setTickets(results);
        setError(null);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <LoadingSpinner />;

  if (tickets.length === 0) return <div>'No tickets'</div>;

  return (
    <>
      <div>Tickets:</div>
      {tickets.map((ticket) => (
        <TicketItem key={ticket.id} ticket={ticket} />
      ))}
    </>
  );
};

// tickets:
// [
//   {
//     id: 't_100',
//     subject: 'Cannot reset password',
//     requester: 'user0@example.com',
//     createdAt: '2025-10-17T10:47:18.032Z',
//     status: 'open',
//     priority: 'low',
//     messages: [{ author: 'user', at: '2025-10-17T10:47:18.032Z', text: 'Initial message...' }],
//   },
//   {
//     id: 't_101',
//     subject: 'Payment failed',
//     requester: 'user1@example.com',
//     createdAt: '2025-10-16T10:47:18.032Z',
//     status: 'pending',
//     priority: 'med',
//     messages: [{ author: 'user', at: '2025-10-17T10:47:18.032Z', text: 'Initial message...' }],
//   },
//   {
//     id: 't_102',
//     subject: 'Bug in checkout',
//     requester: 'user2@example.com',
//     createdAt: '2025-10-15T10:47:18.032Z',
//     status: 'closed',
//     priority: 'high',
//     messages: [{ author: 'user', at: '2025-10-17T10:47:18.033Z', text: 'Initial message...' }],
//   },
//   {
//     id: 't_103',
//     subject: 'Cannot reset password',
//     requester: 'user3@example.com',
//     createdAt: '2025-10-14T10:47:18.033Z',
//     status: 'open',
//     priority: 'low',
//     messages: [{ author: 'user', at: '2025-10-17T10:47:18.033Z', text: 'Initial message...' }],
//   },

// ];

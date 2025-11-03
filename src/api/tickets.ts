import type { Ticket, TicketResponse } from '../types/tickets';
import { api } from './api';

// types used in the app are located in src/types/tickets.ts and if needed import types from there
// types must not be duplicated

// types only used by the API and mocks:

// GET /api/tickets
export async function getTickets(params?: {
  page?: number;
  pageSize?: number;
  q?: string;
  status?: string;
  priority?: string;
}) {
  const { data } = await api.get<TicketResponse>('/tickets', { params });
  return data;
}

// PATCH /api/tickets/bulk
export async function bulkUpdateTickets(
  ids: string[],
  changes: Partial<Pick<Ticket, 'status' | 'priority'>>
) {
  const { data } = await api.patch('/tickets/bulk', { ids, changes });
  return data;
}

// POST /api/tickets/:id/notes
export async function addNote(ticketId: string, text: string) {
  const { data } = await api.post(`/tickets/${ticketId}/notes`, { text });
  return data;
}

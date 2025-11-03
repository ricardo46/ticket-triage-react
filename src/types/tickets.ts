export type Message = { author: 'user' | 'agent'; at: string; text: string };

export const MESSAGES_KEY = 'messages' as const; // the type is 'messages'; if 'as const' was not used the type would be just any string

export type Ticket = {
  id: string;
  subject: string;
  requester: string;
  createdAt: string;
  status: 'open' | 'pending' | 'closed';
  priority: 'low' | 'med' | 'high';
  [MESSAGES_KEY]: Message[];
};

export type TicketResponse = {
  page: number;
  pageSize: number;
  total: number;
  results: Ticket[];
};
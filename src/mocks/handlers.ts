import { http, HttpResponse } from 'msw';
import type { Ticket } from '../types/tickets';

// ---------- in-memory data ----------

const TICKETS: Ticket[] = Array.from({ length: 42 }).map((_, i) => ({
  id: `t_${100 + i}`,
  subject:
    i % 3 === 0 ? 'Cannot reset password' : i % 3 === 1 ? 'Payment failed' : 'Bug in checkout',
  requester: `user${i}@example.com`,
  createdAt: new Date(Date.now() - i * 86_400_000).toISOString(),
  status: (['open', 'pending', 'closed'] as const)[i % 3],
  priority: (['low', 'med', 'high'] as const)[i % 3],
  messages: [
    { author: 'user', at: new Date().toISOString(), text: 'Initial message...' },
    { author: 'agent', at: '2025-10-17T10:47:18.032Z', text: 'End message...' },
  ],
}));

function filterAndPaginate(params: URLSearchParams) {
  const page = Number(params.get('page') ?? '1');
  const pageSize = Number(params.get('pageSize') ?? '3');
  // const pageSize = 10;
  const q = (params.get('q') ?? '').toLowerCase();
  const status = params.get('status'); // 'open' | 'pending' | 'closed' | null
  const priority = params.get('priority'); // 'low' | 'med' | 'high' | null

  let results = TICKETS.filter((t) => {
    const matchesQ = q ? t.subject.toLowerCase().includes(q) : true;
    const matchesStatus = status ? t.status === status : true;
    const matchesPriority = priority ? t.priority === priority : true;
    return matchesQ && matchesStatus && matchesPriority;
  });

  const total = results.length;
  const start = (page - 1) * pageSize;
  results = results.slice(start, start + pageSize);

  return { page, pageSize, total, results };
}

// ---------- handlers ----------
export const handlers = [
  // GET /api/tickets
  http.get('/api/tickets', async ({ request }) => {
    //     if (forceError(request)) {
    //       await delay(randLatency());
    //       return HttpResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    //     }
    const url = new URL(request.url);
    const payload = filterAndPaginate(url.searchParams);
    //     await delay(randLatency());
    return HttpResponse.json(payload);
  }),

  // PATCH /api/tickets/bulk
  //   http.patch('/api/tickets/bulk', async ({ request }) => {
  //     if (forceError(request)) {
  //       await delay(randLatency());
  //       return HttpResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  //     }

  //     // 10% chance of conflict
  //     if (Math.random() < 0.10) {
  //       await delay(randLatency());
  //       return HttpResponse.json({ error: 'conflict' }, { status: 409 });
  //     }

  //     const body = (await request.json()) as {
  //       ids: string[];
  //       changes?: Partial<Pick<Ticket, 'status' | 'priority'>>;
  //     };

  //     const updated: Ticket[] = [];
  //     for (const t of TICKETS) {
  //       if (body.ids.includes(t.id)) {
  //         if (body.changes?.status) t.status = body.changes.status;
  //         if (body.changes?.priority) t.priority = body.changes.priority;
  //         updated.push(t);
  //       }
  //     }

  //     await delay(randLatency());
  //     return HttpResponse.json(updated, { status: 200 });
  //   }),

  // POST /api/tickets/:id/notes
  //   http.post('/api/tickets/:id/notes', async ({ params, request }) => {
  //     if (forceError(request)) {
  //       await delay(randLatency());
  //       return HttpResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  //     }

  //     const { id } = params as { id: string };
  //     const { text } = (await request.json()) as { text: string };
  //     const ticket = TICKETS.find(t => t.id === id);
  //     if (!ticket) {
  //       await delay(randLatency());
  //       return HttpResponse.json({ error: 'Not found' }, { status: 404 });
  //     }

  //     ticket.messages.push({ author: 'agent', at: new Date().toISOString(), text });
  //     await delay(randLatency());
  //     return HttpResponse.json({ ok: true }, { status: 201 });
  //   }),
];

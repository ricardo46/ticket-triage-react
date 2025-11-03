import { MESSAGES_KEY, type Message, type Ticket } from '../../types/tickets';

export default function TicketItem({ ticket }: { ticket: Ticket }) {
  const ticketStringValues = Object.entries(ticket).filter(([key]) => key !== MESSAGES_KEY) as [
    string,
    string,
  ][]; //type assertion

  const ticketMessages: Message[] = ticket[MESSAGES_KEY];

  const renderMessages = (messages: Message[]) => {
    return (
      <>
        {messages.map((message, i) => (
          <div key={`${ticket.id}-${i}`}>
            {Object.entries(message).map(([field, value]) => (
              <li key={`${ticket.id}-${i}-${field}`}>
                {field}: {value}
              </li>
            ))}
          </div>
        ))}
      </>
    );
  };

  return (
    <>
      {ticketStringValues.map(([key, val]) => (
        <li key={`${ticket.id}-${key}`}>{key + ': ' + val}</li>
      ))}
      <div>{'Messages:'}</div>
      <ul>{renderMessages(ticketMessages)}</ul>
    </>
  );
}

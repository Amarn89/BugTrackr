import React from 'react';

function TicketList({ tickets, onUpdate, onDelete }) {
  const handleStatusChange = (ticket, status) => {
    onUpdate(ticket.id, { ...ticket, status });
  };

  return (
    <div>
      <h3>Tickets</h3>
      {tickets.map(ticket => (
        <div
          key={ticket.id}
          style={{
            border: '1px solid #ccc',
            padding: '10px',
            marginBottom: '10px'
          }}
        >
          <h4>{ticket.title}</h4>
          <p>{ticket.description}</p>
          <p>Priority: {ticket.priority}</p>
          <p>Status: {ticket.status}</p>
          <button onClick={() => handleStatusChange(ticket, 'open')}>Open</button>
          <button onClick={() => handleStatusChange(ticket, 'in-progress')}>In Progress</button>
          <button onClick={() => handleStatusChange(ticket, 'closed')}>Closed</button>
          <button onClick={() => onDelete(ticket.id)} style={{ marginLeft: '10px' }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TicketList;

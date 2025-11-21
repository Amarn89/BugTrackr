import React, { useState, useEffect } from 'react';
import { api, setAuthToken } from './api';
import Login from './components/Login';
import TicketList from './components/TicketList';
import TicketForm from './components/TicketForm';

function App() {
  const [token, setToken] = useState('');
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    if (token) {
      setAuthToken(token);
      fetchTickets();
    }
  }, [token]);

  const fetchTickets = async () => {
    const res = await api.get('/tickets');
    setTickets(res.data);
  };

  const handleLogin = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    setToken(res.data.token);
  };

  const handleCreate = async (ticket) => {
    await api.post('/tickets', ticket);
    fetchTickets();
  };

  const handleUpdate = async (id, ticket) => {
    await api.put(`/tickets/${id}`, ticket);
    fetchTickets();
  };

  const handleDelete = async (id) => {
    await api.delete(`/tickets/${id}`);
    fetchTickets();
  };

  if (!token) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>BugTrackr</h1>
      <TicketForm onSubmit={handleCreate} />
      <TicketList
        tickets={tickets}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;

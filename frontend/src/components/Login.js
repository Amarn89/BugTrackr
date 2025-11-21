import React, { useState } from 'react';

function Login({ onLogin }) {
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div style={{ padding: '40px' }}>
      <h2>Login to BugTrackr</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:&nbsp;</label>
          <input value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div style={{ marginTop: '10px' }}>
          <label>Password:&nbsp;</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        <button style={{ marginTop: '15px' }} type="submit">
          Login
        </button>
      </form>
      <p style={{ marginTop: '15px' }}>
        (In a real app, you would first call /api/auth/register to create a user.)
      </p>
    </div>
  );
}

export default Login;

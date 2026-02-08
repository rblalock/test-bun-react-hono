import { useState, useEffect } from 'react';

export default function App() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/hello')
      .then(res => res.json())
      .then(data => {
        setMessage(data.message);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching data:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      backgroundColor: '#f0f0f0'
    }}>
      <h1 style={{ color: '#333', marginBottom: '1rem' }}>
        Hello World!
      </h1>
      <p style={{ color: '#666', fontSize: '1.2rem' }}>
        {loading ? 'Loading...' : message}
      </p>
      <div style={{ marginTop: '2rem', color: '#999', fontSize: '0.9rem' }}>
        <p>Built with Bun + React + Hono</p>
      </div>
    </div>
  );
}

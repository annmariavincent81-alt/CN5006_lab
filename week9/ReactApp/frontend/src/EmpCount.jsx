import { useState, useEffect } from 'react';

function EmpCount() {
  const [total, setTotal] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://127.0.0.1:5000/api/persons/count')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch count');
        return res.json();
      })
      .then((data) => setTotal(data.totalDocuments))
      .catch((err) => {
        console.error(err);
        setError('Unable to load employee count');
      });
  }, []);

  return (
    <div style={{ padding: '15px', border: '1px solid #ccc', borderRadius: '8px', maxWidth: '300px' }}>
      <h2>Total Employees</h2>
      {error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{total}</p>
      )}
    </div>
  );
}

export default EmpCount;
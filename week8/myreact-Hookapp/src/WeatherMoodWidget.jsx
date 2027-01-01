import { useState, useEffect } from 'react';

function WeatherMoodWidget({ weather }) {
  const [count, setCount] = useState(0);
  const [emoji, setEmoji] = useState('☀️');

  useEffect(() => {
    if (weather === 'Sunny') {
      setEmoji('☀️');
    } else if (weather === 'Rainy') {
      setEmoji('🌧️');
    } else if (weather === 'Cloudy') {
      setEmoji('☁️');
    }
  }, [weather]);

  return (
    <div style={{ display: 'inline-block', margin: '10px', padding: '20px', border: '1px solid #ccc', borderRadius: '10px', textAlign: 'center', width: '160px' }}>
      <h3>{weather}</h3>
      <div style={{ fontSize: '48px', margin: '10px 0' }}>{emoji}</div>
      <button onClick={() => setCount((prev) => prev + 1)}>
        Mood Count: {count}
      </button>
    </div>
  );
}

export default WeatherMoodWidget;
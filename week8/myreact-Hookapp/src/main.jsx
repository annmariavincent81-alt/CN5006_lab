import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ClickCounter from './Counter.jsx';
import EmojiCounter from './EmojeeCounter.jsx';
import WeatherMoodWidget from './WeatherMoodWidget.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        padding: '20px',
        backgroundColor: '#121212',
        color: '#ffffff',
        minHeight: '100vh',
      }}
    >
      <ClickCounter />

      <h2>Emoji Counter Lab</h2>
      <EmojiCounter pic="Love" />
      <EmojiCounter pic="Like" />
      <EmojiCounter pic="Sad" />

      <h2 style={{ marginTop: '30px' }}>My Mood Weather Widget</h2>
      <WeatherMoodWidget weather="Sunny" />
      <WeatherMoodWidget weather="Rainy" />
      <WeatherMoodWidget weather="Cloudy" />
    </div>
  </StrictMode>
);
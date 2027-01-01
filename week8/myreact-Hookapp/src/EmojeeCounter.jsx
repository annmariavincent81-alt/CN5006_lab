import { useState, useEffect } from 'react';
import Love from './Love.png';
import Like from './like.png';
import Sad from './sad.png';

function EmojiCounter({ pic }) {
  const [image, setImage] = useState(Love);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (pic === 'Love') {
      setImage(Love);
    } else if (pic === 'Like') {
      setImage(Like);
    } else if (pic === 'Sad') {
      setImage(Sad);
    }
  }, [pic]);

  return (
    <div style={{ display: 'inline-block', margin: '10px', padding: '15px', border: '1px solid #ccc', borderRadius: '8px', textAlign: 'center' }}>
      <p><strong>{pic}</strong></p>
      <img src={image} alt={pic} style={{ width: '60px', height: '60px', display: 'block', margin: '0 auto 10px' }} />
      <button onClick={() => setCount((prev) => prev + 1)}>
        Count: {count}
      </button>
    </div>
  );
}

export default EmojiCounter;
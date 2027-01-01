import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Welcome from './MyApp.jsx';
import Product from './Product.jsx';
import DiscountCalculator from './DiscountCalculator.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <Welcome name="Annmaria" />
      <Product productName="Laptop" price={800} />
      <DiscountCalculator productName="Headphones" price={120} />
    </div>
  </StrictMode>
);
function Product({ productName, price }) {
  function calculateVAT() {
    const vatRate = parseFloat(document.getElementById('vatRate').value);
    const vatMessage = document.getElementById('vatMessage');

    if (isNaN(vatRate) || vatRate < 0) {
      vatMessage.style.color = 'red';
      vatMessage.textContent = 'Please enter a valid VAT rate.';
      return;
    }

    const total = price + (price * vatRate) / 100;
    vatMessage.style.color = 'green';
    vatMessage.style.fontWeight = 'bold';
    vatMessage.textContent = `Price including ${vatRate}% VAT: £${total.toFixed(2)}`;
  }

  return (
    <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc' }}>
      <h2>{productName}</h2>
      <p>Price: £{price.toFixed(2)}</p>
      <label htmlFor="vatRate">VAT Rate (%): </label>
      <input type="number" id="vatRate" placeholder="e.g. 20" />
      <button onClick={calculateVAT} style={{ marginLeft: '10px' }}>
        Calculate VAT
      </button>
      <p id="vatMessage"></p>
    </div>
  );
}

export default Product;
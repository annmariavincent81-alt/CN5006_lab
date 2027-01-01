function DiscountCalculator({ productName, price }) {
  function calculateDiscount() {
    const discountInput = document.getElementById('discountRate').value;
    const discountRate = parseFloat(discountInput);
    const resultEl = document.getElementById('discountMessage');

    if (isNaN(discountRate) || discountRate < 0 || discountRate > 100) {
      resultEl.style.color = 'red';
      resultEl.style.fontWeight = 'bold';
      resultEl.textContent = 'Please enter a valid discount percentage (0–100).';
      return;
    }

    const discountAmount = (price * discountRate) / 100;
    const finalPrice = price - discountAmount;

    resultEl.style.color = 'blue';
    resultEl.style.fontWeight = 'bold';
    resultEl.textContent = `Discounted Price (${discountRate}% off): £${finalPrice.toFixed(2)}`;
  }

  return (
    <div style={{ padding: '15px', border: '1px solid #ccc', borderRadius: '8px', maxWidth: '400px' }}>
      <h2>{productName}</h2>
      <p>Original Price: £{price.toFixed(2)}</p>

      <label htmlFor="discountRate">Discount (%): </label>
      <input
        type="number"
        id="discountRate"
        placeholder="e.g. 15"
        style={{ marginRight: '10px', width: '80px' }}
      />
      <button onClick={calculateDiscount}>Calculate Discount</button>

      <p id="discountMessage" style={{ marginTop: '12px' }}></p>
    </div>
  );
}

export default DiscountCalculator;
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('trackingForm');
  const resultSection = document.getElementById('trackingResult');

  // Simulated order database for demo
  const orders = [
    {
      orderNumber: '123456789',
      email: 'customer@example.com',
      status: 'Shipped',
      estimatedDelivery: 'May 22, 2025',
      trackingUrl: 'https://www.fedex.com/apps/fedextrack/?tracknumbers=123456789',
    },
    {
      orderNumber: '987654321',
      email: 'user@example.com',
      status: 'Processing',
      estimatedDelivery: 'May 28, 2025',
      trackingUrl: null,
    },
  ];

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    resultSection.hidden = true;
    resultSection.textContent = '';

    const orderNum = form.orderNumber.value.trim();
    const email = form.email.value.trim().toLowerCase();

    const order = orders.find(
      (o) => o.orderNumber === orderNum && o.email.toLowerCase() === email
    );

    if (order) {
      let html = `<p><strong>Order Status:</strong> ${order.status}</p>`;
      html += `<p><strong>Estimated Delivery:</strong> ${order.estimatedDelivery}</p>`;
      if (order.trackingUrl) {
        html += `<p><a href="${order.trackingUrl}" target="_blank" rel="noopener">Track your shipment</a></p>`;
      } else {
        html += `<p>Tracking information will be available once your order ships.</p>`;
      }
      resultSection.innerHTML = html;
    } else {
      resultSection.textContent =
        'Sorry, we could not find an order matching that number and email. Please check your details and try again.';
    }
    resultSection.hidden = false;
  });
});

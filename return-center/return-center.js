document.addEventListener('DOMContentLoaded', () => {
  const step1 = document.getElementById('step-1');
  const step2 = document.getElementById('step-2');
  const step3 = document.getElementById('step-3');

  const orderLookupForm = document.getElementById('orderLookupForm');
  const itemsReturnForm = document.getElementById('itemsReturnForm');

  const orderLookupError = document.getElementById('orderLookupError');
  const itemsReturnError = document.getElementById('itemsReturnError');
  const printLabelBtn = document.getElementById('printLabelBtn');
  const startNewReturnBtn = document.getElementById('startNewReturn');

  // Simulated order data (in real life fetch from backend)
  const mockOrder = {
    orderNumber: '123456789',
    email: 'customer@example.com',
    items: [
      {
        id: 'aria-crossbody',
        name: 'Aria Crossbody',
        color: 'Black',
        qtyPurchased: 1,
      },
      // add more if needed
    ],
  };

  // Step 1: Order Lookup
  orderLookupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    orderLookupError.textContent = '';
    const orderNum = orderLookupForm.orderNumber.value.trim();
    const email = orderLookupForm.emailLookup.value.trim().toLowerCase();

    if (
      orderNum === mockOrder.orderNumber &&
      email === mockOrder.email.toLowerCase()
    ) {
      // Populate Step 2 form with items dynamically if you want
      // Enable quantity and reason selects
      step1.classList.remove('active');
      step2.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      orderLookupError.textContent =
        'Order not found. Please check your order number and email.';
    }
  });

  // Enable reason selects only if quantity > 0
  const returnItems = step2.querySelectorAll('.return-item');
  returnItems.forEach((item) => {
    const qtyInput = item.querySelector('input[type="number"]');
    const reasonSelect = item.querySelector('select');
    qtyInput.addEventListener('input', () => {
      if (qtyInput.value > 0) {
        reasonSelect.disabled = false;
        reasonSelect.required = true;
      } else {
        reasonSelect.disabled = true;
        reasonSelect.required = false;
        reasonSelect.value = '';
      }
    });
  });

  // Step 2: Items Return Form
  itemsReturnForm.addEventListener('submit', (e) => {
    e.preventDefault();
    itemsReturnError.textContent = '';

    let valid = false;
    returnItems.forEach((item) => {
      const qtyInput = item.querySelector('input[type="number"]');
      const reasonSelect = item.querySelector('select');
      if (parseInt(qtyInput.value) > 0 && reasonSelect.value) {
        valid = true;
      }
    });

    if (!valid) {
      itemsReturnError.textContent =
        'Please select at least one item with a quantity and reason for return.';
      return;
    }

    // Simulate generating a return label
    step2.classList.remove('active');
    step3.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Here you would trigger backend API to generate return label
    // For demo, link does nothing
    printLabelBtn.href = '#';
  });

  // Start New Return
  startNewReturnBtn.addEventListener('click', () => {
    step3.classList.remove('active');
    step1.classList.add('active');
    orderLookupForm.reset();
    itemsReturnForm.reset();
    // Disable reason selects again
    returnItems.forEach((item) => {
      const reasonSelect = item.querySelector('select');
      reasonSelect.disabled = true;
      reasonSelect.required = false;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

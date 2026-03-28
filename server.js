const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const app = express();

app.post('/webhook', express.raw({type: 'application/json'}), async (req, res) => {
  const event = JSON.parse(req.body);

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const customerId = session.customer;

    const dailyPrice = 'price_1TFCInKKJ4wckBa1lPY6k5gp';
    const yearlyPrice = 'price_1TFCIoKKJ4wckBa1icjIiItc';

    await stripe.subscriptionSchedules.create({
      customer: customerId,
      start_date: 'now',
      end_behavior: 'release',
      phases: [
        {
          items: [{ price: dailyPrice, quantity: 1 }],
          duration: { interval: 'day', interval_count: 1 },
        },
        {
          items: [{ price: yearlyPrice, quantity: 1 }],
        },
      ],
    });
  }

  res.json({ received: true });
});

app.listen(3000, () => console.log('Servidor corriendo'));

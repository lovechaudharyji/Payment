
const express = require('express');
const Razorpay = require('razorpay');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

app.post('/create-payment-link', async (req, res) => {
  const { amount, notes } = req.body;
  console.log("Request body:", req.body);

  try {
    const response = await razorpay.paymentLink.create({
      amount: Number(amount) * 100,      // amount in paise
      currency: 'INR',
      description: notes || 'Payment for order',
      customer: {
        name: notes || 'Customer',
        email: 'love@example.com',      // use real email if available
        contact: '9811686583',          // use real phone if available
      },
      notify: { sms: true, email: true },
      reminder_enable: true,
      callback_url: 'https://yourdomain.com/payment-success',  // Replace with your URL
      callback_method: 'get',
      notes: { description: notes || 'Payment for order' },
    });

    console.log("Razorpay payment link response:", response);
    res.json({ link: response.short_url });
  } catch (error) {
    console.error('Error generating payment link:', error);
    res.status(500).json({ error: 'Failed to generate payment link', details: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

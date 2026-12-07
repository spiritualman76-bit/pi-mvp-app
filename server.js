require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const PI_API_BASE = 'https://api.minepi.com/v2';
const HEADERS = {
  Authorization: `Key ${process.env.PI_API_KEY}`,
  'Content-Type': 'application/json',
};

// 1. 결제 승인 (Server-Side Approval)
app.post('/api/payments/approve', async (req, res) => {
  const { paymentId } = req.body;
  try {
    const response = await axios.post(
      `${PI_API_BASE}/payments/${paymentId}/approve`,
      {},
      { headers: HEADERS }
    );
    res.json(response.data);
  } catch (error) {
    console.error('Approve Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Payment approval failed' });
  }
});

// 2. 결제 완료 (Server-Side Completion)
app.post('/api/payments/complete', async (req, res) => {
  const { paymentId, txid } = req.body;
  try {
    const response = await axios.post(
      `${PI_API_BASE}/payments/${paymentId}/complete`,
      { txid },
      { headers: HEADERS }
    );
    res.json(response.data);
  } catch (error) {
    console.error('Complete Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Payment completion failed' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

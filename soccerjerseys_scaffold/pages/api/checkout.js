export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { jerseyId, amount } = req.body;
  // Demo: return a fake payment intent object
  return res.json({ success: true, paymentIntent: { id: 'pi_demo_123', jerseyId, amount } });
}

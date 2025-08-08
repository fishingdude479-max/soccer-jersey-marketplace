export default function handler(req, res) {
  // For demo purposes: recreate the same STORE as index.js
  const STORE = [
    {
      id: 'jersey-1',
      seller_id: 'user-1',
      title: 'Manchester United 2021 Home',
      team: 'Manchester United',
      player: 'Bruno Fernandes',
      year: 2021,
      size: 'M',
      condition: 'Like New',
      description: 'Lightly worn, original patches.',
      price_cents: 12000,
      verified: true,
      images: ['/samples/manutd-2021.jpg']
    },
    {
      id: 'jersey-2',
      seller_id: 'user-2',
      title: 'FC Barcelona 2019 Away',
      team: 'FC Barcelona',
      player: 'Lionel Messi',
      year: 2019,
      size: 'L',
      condition: 'Good',
      description: 'Some wear on sleeve.',
      price_cents: 8500,
      verified: false,
      images: ['/samples/barca-2019.jpg']
    }
  ];

  if (req.method !== 'GET') return res.status(405).end();
  const { id } = req.query;
  const item = STORE.find(s => s.id === id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  return res.json(item);
}

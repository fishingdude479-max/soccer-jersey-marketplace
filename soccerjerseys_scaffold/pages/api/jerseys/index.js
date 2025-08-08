/**
 * Simple in-memory demo store.
 */
let STORE = null;
function initStore() {
  if (STORE) return;
  STORE = [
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
}
export default function handler(req, res) {
  initStore();
  if (req.method === 'GET') {
    return res.json(STORE);
  }
  if (req.method === 'POST') {
    const data = req.body;
    const newItem = {
      id: 'jersey-' + (STORE.length + 1),
      ...data
    };
    STORE.push(newItem);
    return res.status(201).json(newItem);
  }
  res.status(405).end();
}

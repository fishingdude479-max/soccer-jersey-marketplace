# SoccerJerseys.market — Starter Scaffold

This scaffold contains a minimal Next.js marketplace focused on soccer jerseys.
It includes:
- Next.js frontend pages (home, product)
- React components (JerseyCard)
- API routes (basic CRUD for jerseys, upload URL stub, Stripe checkout stub)
- SQL migration to create tables in PostgreSQL (optional)
- README with setup steps

## Local setup (development)

1. Install dependencies
```bash
npm install
```

2. Start the dev server:
```bash
npm run dev
```

3. Visit `http://localhost:3000`

Notes:
- This is a demo scaffold using an in-memory store for API routes.
- Replace API routes with real DB/Stripe/S3 integrations when ready.

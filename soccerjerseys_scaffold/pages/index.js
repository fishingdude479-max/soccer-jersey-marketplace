import useSWR from 'swr';
import JerseyCard from '../components/JerseyCard';

const fetcher = url => fetch(url).then(r=>r.json());

export default function Home() {
  const { data, error } = useSWR('/api/jerseys', fetcher);

  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>SoccerJerseys.market</h1>
          <p style={{marginTop:6}}>Buy, sell & trade real soccer jerseys — authenticated & community trusted.</p>
        </div>
        <div>
          <button>Login</button>
        </div>
      </header>

      <section style={{marginTop:20}}>
        <h2>Featured</h2>
        <div style={{marginTop:12}} className="grid">
          {error && <div>Error loading jerseys</div>}
          {!data && <div>Loading...</div>}
          {data && data.map(j => <JerseyCard key={j.id} jersey={j} />)}
        </div>
      </section>
    </main>
  );
}

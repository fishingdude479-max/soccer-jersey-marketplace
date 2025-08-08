import { useRouter } from 'next/router';
import useSWR from 'swr';

const fetcher = url => fetch(url).then(r=>r.json());

export default function JerseyDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { data: jersey } = useSWR(id ? `/api/jerseys/${id}` : null, fetcher);

  if (!jersey) return <div className="container">Loading...</div>;

  return (
    <main className="container" style={{display:'flex', gap:24}}>
      <div style={{flex:'1 1 60%'}}>
        <img src={jersey.images?.[0] || '/placeholder.jpg'} alt={jersey.title} style={{width:'100%', borderRadius:8}}/>
      </div>
      <aside style={{width:360}}>
        <h1 style={{marginTop:0}}>{jersey.title}</h1>
        <p>{jersey.team} • {jersey.player} • {jersey.year}</p>
        <p><strong>${((jersey.price_cents||0)/100).toFixed(2)}</strong></p>
        <div style={{marginTop:12}}>
          <button onClick={async ()=> {
            const res = await fetch('/api/checkout', {
              method:'POST',
              headers:{'Content-Type':'application/json'},
              body: JSON.stringify({ jerseyId: jersey.id, amount: jersey.price_cents || 0 })
            });
            const j = await res.json();
            alert('Checkout created (demo): ' + JSON.stringify(j));
          }}>Buy Now</button>
          <button style={{marginLeft:8}}>Make Offer</button>
        </div>

        <div style={{marginTop:18}}>
          <h3>Seller</h3>
          <div style={{paddingTop:6}}>User: {jersey.seller_id}</div>
        </div>
      </aside>
    </main>
  );
}

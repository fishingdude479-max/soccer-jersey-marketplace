import Link from 'next/link';

export default function JerseyCard({ jersey }) {
  return (
    <div className="card">
      <Link href={`/jerseys/${jersey.id}`}>
        <a>
          <img className="cover" src={jersey.images?.[0] || '/placeholder.jpg'} alt={jersey.title} />
          <div style={{padding:12}}>
            <h3 style={{margin:0,fontSize:16}}>{jersey.title}</h3>
            <div style={{marginTop:8, display:'flex', alignItems:'center'}}>
              {jersey.verified && <span className="badge">Verified</span>}
              <span className="badge">{jersey.condition || 'Unknown'}</span>
              <strong style={{marginLeft:'auto'}}>${((jersey.price_cents||0)/100).toFixed(2)}</strong>
            </div>
          </div>
        </a>
      </Link>
    </div>
  );
}

import { sampleListings } from '../../data/sampleListings';
import { useAppStore } from '../../store/useAppStore';

export function TrailPage() {
  const { trailIds, createdListings, removeFromTrail, optimizeTrail } = useAppStore();
  const allListings = [...createdListings, ...sampleListings];
  const trail = trailIds
    .map((id) => allListings.find((item) => item.id === id))
    .filter(Boolean);

  const miles = trail.reduce((total, item) => total + (item?.distanceMiles ?? 0), 0);

  return (
    <main className="trail-page">
      <section className="trail-hero">
        <h1>My Trail</h1>
        <p>Your treasure day, organized stop by stop.</p>
      </section>

      <div className="trail-summary">
        <div><b>{trail.length}</b><span>Stops</span></div>
        <div><b>{miles.toFixed(1)}</b><span>Miles</span></div>
        <div><b>{trail.length * 22} min</b><span>Drive time</span></div>
      </div>

      <section className="timeline">
        {trail.map((listing, index) => listing && (
          <article className="timeline-stop" key={listing.id}>
            <div className="timeline-time">{8 + index}:00</div>
            <div className="timeline-line"><span>{index + 1}</span></div>
            <img src={listing.image} alt="" />
            <div>
              <h3>{listing.title}</h3>
              <p>{listing.distanceMiles} mi · {listing.hours}</p>
            </div>
            <button onClick={() => removeFromTrail(listing.id)}>×</button>
          </article>
        ))}
      </section>

      <div className="route-actions">
        <button
          className="primary-wide"
          onClick={() => trail[0] && window.open(`https://maps.apple.com/?daddr=${encodeURIComponent(trail[0].address)}`)}
        >
          Start Trail
        </button>
        <button className="secondary-wide" onClick={() => optimizeTrail(allListings)}>
          Optimize
        </button>
      </div>
    </main>
  );
}

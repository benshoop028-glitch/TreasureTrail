import { useNavigate } from 'react-router-dom';
import { sampleListings } from '../../data/sampleListings';
import { useAppStore } from '../../store/useAppStore';
import { ListingCard } from '../../components/ListingCard';

export function HomePage() {
  const navigate = useNavigate();
  const { selectListing, savedIds, toggleSaved } = useAppStore();
  const featured = sampleListings[0];

  return (
    <main className="page-shell">
      <header className="topbar">
        <button className="icon-btn">☰</button>
        <button className="icon-btn">♧</button>
      </header>

      <section className="founder-hero">
        <div className="founder-copy">
          <div className="weather-line">☀️ 73° · Perfect treasure weather</div>
          <div className="greeting">Good morning, Ben.</div>
          <h1>Today is built for finding something great.</h1>
          <p>{sampleListings.length} places and sales are waiting near you.</p>
          <button className="hero-primary" onClick={() => navigate('/trail')}>Continue My Trail</button>
        </div>
        <img src="/hero.jpg" alt="" />
      </section>

      <button className="search-card" onClick={() => navigate('/explore')}>
        <span>⌕</span><span>Search sales, items or places</span>
      </button>

      <section className="section">
        <div className="section-head"><h2>Featured Today</h2><button onClick={() => navigate('/explore')}>View all</button></div>
        <article className="featured-hero" onClick={() => selectListing(featured.id)}>
          <img src={featured.image} alt="" />
          <div className="featured-overlay">
            <span>ESTATE SALE · 2.4 MI</span>
            <h2>{featured.title}</h2>
            <p>Furniture, vintage decor, books and collectibles.</p>
          </div>
          <button
            className="featured-save"
            onClick={(event) => {
              event.stopPropagation();
              toggleSaved(featured.id);
            }}
          >
            {savedIds.includes(featured.id) ? '♥' : '♡'}
          </button>
        </article>
      </section>

      <section className="section">
        <div className="section-head"><h2>Newly Posted</h2><button onClick={() => navigate('/explore')}>See all</button></div>
        <div className="horizontal-feed">
          {sampleListings.slice(1, 5).map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onOpen={() => selectListing(listing.id)}
            />
          ))}
        </div>
      </section>

      <button className="fab" onClick={() => navigate('/post')} aria-label="Post a sale">＋</button>
    </main>
  );
}

import { ListingCard } from '../../components/ListingCard';
import { sampleListings } from '../../data/sampleListings';
import { useAppStore } from '../../store/useAppStore';

export function SavedPage() {
  const { savedIds, createdListings, selectListing } = useAppStore();
  const saved = [...createdListings, ...sampleListings].filter((item) => savedIds.includes(item.id));

  return (
    <main className="page">
      <div className="page-head"><h1>SAVED FINDS</h1></div>
      {saved.length ? (
        <section className="results-list">
          {saved.map((listing) => (
            <ListingCard key={listing.id} listing={listing} onOpen={() => selectListing(listing.id)} />
          ))}
        </section>
      ) : (
        <section className="empty-state">
          <div>♡</div>
          <h2>No saved finds yet</h2>
          <p>Tap a heart on any listing to save it here.</p>
        </section>
      )}
    </main>
  );
}

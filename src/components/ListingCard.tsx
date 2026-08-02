import type { Listing } from '../types/listing';
import { useAppStore } from '../store/useAppStore';

interface Props {
  listing: Listing;
  onOpen: () => void;
}

export function ListingCard({ listing, onOpen }: Props) {
  const { savedIds, trailIds, toggleSaved, addToTrail } = useAppStore();
  const saved = savedIds.includes(listing.id);
  const inTrail = trailIds.includes(listing.id);

  return (
    <article className="listing-card">
      <button className="listing-image" onClick={onOpen} aria-label={`Open ${listing.title}`}>
        <img src={listing.image} alt="" />
      </button>
      <button className="heart-button" onClick={() => toggleSaved(listing.id)}>
        {saved ? '♥' : '♡'}
      </button>
      <div className="listing-copy">
        <span className="type">{listing.type.toUpperCase()}</span>
        <h3>{listing.title}</h3>
        <p>{listing.distanceMiles} mi · {listing.hours}</p>
        <div className="listing-actions">
          <button className="secondary" onClick={onOpen}>Details</button>
          <button className="primary" onClick={() => addToTrail(listing.id)}>
            {inTrail ? 'In Trail' : 'Add to Trail'}
          </button>
        </div>
      </div>
    </article>
  );
}

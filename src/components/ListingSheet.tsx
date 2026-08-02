import { useMemo } from 'react';
import { useAppStore } from '../store/useAppStore';
import type { Listing } from '../types/listing';

interface Props {
  listings: Listing[];
}

export function ListingSheet({ listings }: Props) {
  const {
    selectedListingId,
    selectListing,
    savedIds,
    trailIds,
    toggleSaved,
    addToTrail,
  } = useAppStore();

  const listing = useMemo(
    () => listings.find((item) => item.id === selectedListingId),
    [listings, selectedListingId],
  );

  if (!listing) return null;

  const saved = savedIds.includes(listing.id);
  const inTrail = trailIds.includes(listing.id);

  return (
    <div className="sheet open" role="dialog" aria-modal="true">
      <button className="sheet-backdrop" onClick={() => selectListing(null)} aria-label="Close" />
      <article className="sheet-panel">
        <div className="detail-hero" style={{ backgroundImage: `url(${listing.image})` }}>
          <div className="detail-actions">
            <button onClick={() => selectListing(null)}>←</button>
            <div>
              <button onClick={() => navigator.share?.({ title: listing.title })}>⇧</button>
              <button onClick={() => toggleSaved(listing.id)}>{saved ? '♥' : '♡'}</button>
            </div>
          </div>
        </div>
        <div className="detail-copy">
          <span className="type">{listing.type.toUpperCase()}</span>
          <h1>{listing.title}</h1>
          <div className="detail-meta">
            <span>▣ {listing.dates}</span>
            <span>◷ {listing.hours}</span>
            <span>⌖ {listing.distanceMiles} mi away</span>
          </div>
          <p>Beautiful vintage finds, collectibles, furniture, books, and local treasures.</p>
          <div className="seller-panel">
            <b>{listing.seller}</b>
            <span>Verified local listing</span>
          </div>
          <div className="info-grid">
            <div><b>Crowd</b><span>{listing.crowd}</span></div>
            <div><b>Parking</b><span>{listing.parking}</span></div>
            <div><b>Best time</b><span>{listing.bestTime}</span></div>
          </div>
          <div className="chips">
            {listing.tags.map((tag) => <span className="chip" key={tag}>{tag}</span>)}
          </div>
          <div className="actions">
            <button
              className="action green"
              onClick={() => window.open(`https://maps.apple.com/?daddr=${encodeURIComponent(listing.address)}`)}
            >
              ↗ Directions
            </button>
            <button className="action coral" onClick={() => addToTrail(listing.id)}>
              {inTrail ? '✓ In My Trail' : '＋ Add to My Trail'}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

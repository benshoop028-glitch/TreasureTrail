import { useMemo, useState } from 'react';
import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useListings } from '../../hooks/useListings';
import { useAppStore } from '../../store/useAppStore';
import type { ListingType } from '../../types/listing';
import { ListingCard } from '../../components/ListingCard';

function CenterMap({ listingId, listings }: { listingId: string | null; listings: import('../../types/listing').Listing[] }) {
  const map = useMap();
  const listing = allListings.find((item) => item.id === listingId);
  if (listing) map.panTo([listing.latitude, listing.longitude]);
  return null;
}

export function ExplorePage() {
  const { selectedListingId, selectListing } = useAppStore();
  const { listings: allListings, loading, error } = useListings();
  const [view, setView] = useState<'map' | 'list'>('map');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'All' | ListingType>('All');

  const listings = useMemo(
    () =>
      allListings.filter((item) => {
        const category = filter === 'All' || item.type === filter;
        const text = [item.title, item.type, item.address, ...item.tags]
          .join(' ')
          .toLowerCase();
        return category && text.includes(query.toLowerCase());
      }),
    [allListings, filter, query],
  );

  if (loading) return <main className="loading-page">Loading nearby treasures…</main>;
  if (error) return <main className="loading-page">{error}</main>;

  return (
    <main className={view === 'map' ? 'map-page' : 'list-page'}>
      <div className="explore-toolbar">
        <button onClick={() => setView(view === 'map' ? 'list' : 'map')}>
          {view === 'map' ? '☷' : '⌖'}
        </button>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search this area"
        />
        <button>⚙</button>
      </div>

      <div className="filter-strip">
        {(['All', 'Estate Sale', 'Garage Sale', 'Yard Sale', 'Thrift Shop', 'Record Store'] as const).map((item) => (
          <button
            key={item}
            className={filter === item ? 'active' : ''}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {view === 'map' ? (
        <>
          <MapContainer center={[40.515, -78.4]} zoom={13} className="leaflet-map">
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {listings.map((listing) => {
              const icon = L.divIcon({
                className: 'custom-pin',
                html: `<div class="pin-bubble" style="background:${listing.color}"><span>${listing.icon}</span></div>`,
                iconSize: [44, 44],
                iconAnchor: [22, 38],
              });
              return (
                <Marker
                  key={listing.id}
                  position={[listing.latitude, listing.longitude]}
                  icon={icon}
                  eventHandlers={{ click: () => selectListing(listing.id) }}
                />
              );
            })}
            <CenterMap listingId={selectedListingId} listings={listings} />
          </MapContainer>
          {selectedListingId && (
            <div className="map-selection">
              <ListingCard
                listing={listings.find((item) => item.id === selectedListingId) ?? listings[0]}
                onOpen={() => selectListing(selectedListingId)}
              />
            </div>
          )}
        </>
      ) : (
        <section className="results-list">
          {listings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onOpen={() => selectListing(listing.id)}
            />
          ))}
        </section>
      )}
    </main>
  );
}

import { useEffect, useState } from 'react';
import { listingRepository } from '../repositories';
import type { Listing } from '../types/listing';

export function useListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function refresh() {
    setLoading(true);
    setError('');
    try {
      setListings(await listingRepository.list());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to load listings.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  return { listings, loading, error, refresh };
}

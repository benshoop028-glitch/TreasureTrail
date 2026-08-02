import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listingRepository } from '../../repositories';
import { storageService } from '../../services/storageService';
import { useAuthContext } from '../auth/AuthContext';
import type { Listing, ListingType } from '../../types/listing';

export function PostPage() {
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const [imagePreview, setImagePreview] = useState('/yard.jpg');
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError('');

    try {
      const image = file && user
        ? await storageService.uploadListingPhoto(file, user.id)
        : imagePreview;

      const listing: Listing = {
        id: `draft-${Date.now()}`,
        title: String(form.get('title')),
        type: String(form.get('type')) as ListingType,
        latitude: 40.515 + (Math.random() - 0.5) * 0.04,
        longitude: -78.4 + (Math.random() - 0.5) * 0.05,
        distanceMiles: 1.8,
        hours: String(form.get('hours')),
        dates: String(form.get('date')),
        image,
        color: '#C85B36',
        icon: '🏷',
        tags: String(form.get('items')).split(',').map((item) => item.trim()).filter(Boolean),
        address: String(form.get('address')),
        crowd: 'New',
        parking: String(form.get('parking') || 'Not provided'),
        bestTime: String(form.get('bestTime') || 'Not provided'),
        seller: user?.displayName ?? 'Local Seller',
      };

      await listingRepository.create(listing, user?.id ?? 'local-preview');
      navigate('/explore');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to publish the listing.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="form-page">
      <div className="toolbar-title">
        <button onClick={() => navigate(-1)}>←</button>
        <div><h1>Post a Sale</h1><p>Create a clear listing in under two minutes.</p></div>
      </div>

      <form className="form-card" onSubmit={submit}>
        <label>Sale title<input name="title" required placeholder="Neighborhood Treasure Sale" /></label>
        <label>
          Sale type
          <select name="type">
            <option>Yard Sale</option><option>Garage Sale</option><option>Estate Sale</option>
            <option>Thrift Shop</option><option>Antique Shop</option><option>Record Store</option>
          </select>
        </label>
        <label>Address<input name="address" required placeholder="123 Main Street, Altoona, PA" /></label>
        <label>Date<input name="date" type="date" required /></label>
        <label>Hours<input name="hours" required placeholder="8:00 AM – 2:00 PM" /></label>
        <label>Parking<input name="parking" placeholder="Street parking, driveway, private lot..." /></label>
        <label>Best arrival time<input name="bestTime" placeholder="Before 10 AM" /></label>
        <label>Featured items<textarea name="items" placeholder="Tools, records, furniture, Pyrex..." /></label>
        <label className="upload-box">
          Add a cover photo
          <input
            type="file"
            accept="image/*"
            onChange={(event) => {
              const nextFile = event.target.files?.[0] ?? null;
              setFile(nextFile);
              if (nextFile) setImagePreview(URL.createObjectURL(nextFile));
            }}
          />
          <span>Tap to choose a photo</span>
        </label>
        <img className="preview-photo" src={imagePreview} alt="Listing preview" />
        {error && <div className="form-error">{error}</div>}
        <button className="primary-wide" type="submit" disabled={busy}>
          {busy ? 'Publishing…' : 'Publish Listing'}
        </button>
      </form>
    </main>
  );
}

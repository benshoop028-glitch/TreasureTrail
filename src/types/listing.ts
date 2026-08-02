export type ListingType =
  | 'Estate Sale'
  | 'Garage Sale'
  | 'Yard Sale'
  | 'Thrift Shop'
  | 'Antique Shop'
  | 'Record Store';

export interface Listing {
  id: string;
  title: string;
  type: ListingType;
  latitude: number;
  longitude: number;
  distanceMiles: number;
  hours: string;
  dates: string;
  image: string;
  color: string;
  icon: string;
  tags: string[];
  address: string;
  crowd: string;
  parking: string;
  bestTime: string;
  seller: string;
}

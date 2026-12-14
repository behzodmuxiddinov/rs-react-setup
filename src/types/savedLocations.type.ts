import type { Units } from './weather.type';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: {
    temp: number;
    fetchedAt: string;
  };
  status: Status;
  error?: string;
}

export interface SavedLocationItemProps {
  location: SavedLocation;
  onRefresh: ({
    id,
    lat,
    lng,
    unit,
  }: {
    id: string;
    lat: number;
    lng: number;
    unit: Units;
  }) => void;
  onRemove: (id: string) => void;
}

export interface SavedLocationsProps {
  locations: SavedLocation[];
  onRefresh: ({
    id,
    lat,
    lng,
    unit,
  }: {
    id: string;
    lat: number;
    lng: number;
    unit: Units;
  }) => void;
  onRemove: (id: string) => void;
}

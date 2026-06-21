export type MediaCategory = 'books' | 'movies' | 'games';
export type MediaStatus = 'loved' | 'liked' | 'dropped' | 'queued';

export interface MediaItem {
  id: string;
  title: string;
  creator: string;
  category: MediaCategory;
  year: number;
  status: MediaStatus;
  cover?: string;
  review?: string;
  rating?: number;
  dateAdded: Date;
}

export interface FilterState {
  category: MediaCategory | 'all';
  status: MediaStatus | 'all';
  searchQuery: string;
}
import React, { useState, useMemo } from 'react';
import { MediaCard } from '../../components/media/MediaCard/MediaCard';
import { LibraryHero } from '../../components/core/LibraryHero/LibraryHero';
import { CategoryFilter } from '../../components/core/CategoryFilter/CategoryFilter';
import { StatusFilter } from '../../components/core/StatusFilter/StatusFilter';
import { MOCK_MEDIA } from '../../utils/mockData';
import type { FilterState, MediaCategory, MediaStatus } from '../../types/index';
import styles from './Library.module.scss';

const categories: { label: string; value: MediaCategory | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Books', value: 'books' },
  { label: 'Movies', value: 'movies' },
  { label: 'Games', value: 'games' },
];

const statuses: { label: string; value: MediaStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Loved', value: 'loved' },
  { label: 'Liked', value: 'liked' },
  { label: 'Dropped', value: 'dropped' },
  { label: 'Queued', value: 'queued' },
];

export const Library: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    status: 'all',
    searchQuery: '',
  });

  const filteredItems = useMemo(() => {
    return MOCK_MEDIA.filter((item) => {
      if (filters.category !== 'all' && item.category !== filters.category) return false;
      if (filters.status !== 'all' && item.status !== filters.status) return false;
      if (filters.searchQuery && !item.title.toLowerCase().includes(filters.searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [filters]);

  const categoryCounts = useMemo(() => ({
    all: MOCK_MEDIA.length,
    books: MOCK_MEDIA.filter(item => item.category === 'books').length,
    movies: MOCK_MEDIA.filter(item => item.category === 'movies').length,
    games: MOCK_MEDIA.filter(item => item.category === 'games').length,
  }), []);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className={styles.library}>
      <LibraryHero itemCount={MOCK_MEDIA.length} />

      <CategoryFilter
        categories={categories}
        categoryCounts={categoryCounts}
        activeCategory={filters.category}
        onChange={(value) => handleFilterChange('category', value)}
      />

      <StatusFilter
        statuses={statuses}
        activeStatus={filters.status}
        onChange={(value) => handleFilterChange('status', value)}
      />

      <div className={styles.grid}>
        {filteredItems.map((item) => (
          <MediaCard
            key={item.id}
            title={item.title}
            creator={item.creator}
            category={item.category}
            year={item.year}
            status={item.status}
            cover={item.cover}
            onClick={() => console.log('Navigate to', item.id)}
          />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className={styles.empty}>
          <p>Nothing here yet. Add the first thing you loved.</p>
        </div>
      )}
    </div>
  );
};

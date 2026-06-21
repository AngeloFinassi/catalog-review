import React, { useState, useMemo } from 'react';
import { MediaCard } from '../../components/media/MediaCard/MediaCard';
import { Button } from '../../components/core/Button/Button';
import { MOCK_MEDIA } from '../../utils/mockData';
import type { FilterState, MediaCategory, MediaStatus } from '../../types/index';
import styles from './Library.module.scss';

export const Library: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    status: 'all',
    searchQuery: '',
  });

  const filteredItems = useMemo(() => {
    return MOCK_MEDIA.filter((item) => {
      if (filters.category !== 'all' && item.category !== filters.category) {
        return false;
      }
      if (filters.status !== 'all' && item.status !== filters.status) {
        return false;
      }
      if (
        filters.searchQuery &&
        !item.title.toLowerCase().includes(filters.searchQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className={styles.library}>
      <header className={styles.hero}>
        <h1>Everything I've read, watched & played.</h1>
        <p>A personal archive of books, films, and games I care about.</p>
      </header>

      <div className={styles.controls}>
        <input
          type="text"
          placeholder="Search..."
          value={filters.searchQuery}
          onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
          className={styles.search}
        />
        <Button onClick={() => console.log('Add new')}>Add to library</Button>
      </div>

      <div className={styles.filters}>
        <button
          className={`${styles.filterChip} ${
            filters.category === 'all' ? styles.active : ''
          }`}
          onClick={() => handleFilterChange('category', 'all')}
        >
          All
        </button>
        <button
          className={`${styles.filterChip} ${
            filters.category === 'books' ? styles.active : ''
          }`}
          onClick={() => handleFilterChange('category', 'books')}
        >
          Books
        </button>
        <button
          className={`${styles.filterChip} ${
            filters.category === 'movies' ? styles.active : ''
          }`}
          onClick={() => handleFilterChange('category', 'movies')}
        >
          Movies
        </button>
        <button
          className={`${styles.filterChip} ${
            filters.category === 'games' ? styles.active : ''
          }`}
          onClick={() => handleFilterChange('category', 'games')}
        >
          Games
        </button>
      </div>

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
import React from 'react';
import type { MediaCategory } from '../../../types/index';
import { CategoryChip } from './CategoryChip/CategoryChip';
import styles from './CategoryFilter.module.scss';

interface CategoryFilterProps {
  categories: { label: string; value: MediaCategory | 'all' }[];
  categoryCounts: Record<MediaCategory | 'all', number>;
  activeCategory: MediaCategory | 'all';
  onChange: (value: MediaCategory | 'all') => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  categoryCounts,
  activeCategory,
  onChange,
}) => (
  <div className={styles.filters}>
    {categories.map(({ label, value }) => (
      <CategoryChip
        key={value}
        label={label}
        count={categoryCounts[value]}
        isActive={activeCategory === value}
        variant={value}
        onClick={() => onChange(value)}
      />
    ))}
  </div>
);

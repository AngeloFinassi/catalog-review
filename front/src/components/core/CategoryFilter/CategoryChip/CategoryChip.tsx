import React from 'react';
import type { MediaCategory } from '../../../../types/index';
import styles from './CategoryChip.module.scss';

interface CategoryChipProps {
  label: string;
  count: number;
  isActive: boolean;
  variant: MediaCategory | 'all';
  onClick: () => void;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({ label, count, isActive, variant, onClick }) => (
  <button
    className={`${styles.chip} ${styles[variant]} ${isActive ? styles.active : ''}`}
    onClick={onClick}
  >
    {label} <span className={styles.count}>{count}</span>
  </button>
);

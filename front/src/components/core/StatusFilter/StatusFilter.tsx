import React from 'react';
import type { MediaStatus } from '../../../types/index';
import styles from './StatusFilter.module.scss';

interface StatusFilterProps {
  statuses: { label: string; value: MediaStatus | 'all' }[];
  activeStatus: MediaStatus | 'all';
  onChange: (value: MediaStatus | 'all') => void;
}

export const StatusFilter: React.FC<StatusFilterProps> = ({ statuses, activeStatus, onChange }) => (
  <div className={styles.statusFilters}>
    <span className={styles.statusLabel}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="4" y1="6" x2="20" y2="6" />
        <circle cx="10" cy="6" r="2.5" fill="currentColor" stroke="none" />
        <line x1="4" y1="14" x2="20" y2="14" />
        <circle cx="16" cy="14" r="2.5" fill="currentColor" stroke="none" />
      </svg>
      Status
    </span>
    {statuses.map(({ label, value }) => (
      <button
        key={value}
        className={`${styles.statusButton} ${activeStatus === value ? styles.activeStatus : ''}`}
        onClick={() => onChange(value)}
      >
        {label}
      </button>
    ))}
  </div>
);

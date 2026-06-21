import React from 'react';
import { Badge } from '../../core/Badge/Badge';
import { StatusTag } from '../StatusTag/StatusTag';
import styles from './MediaCard.module.scss';

type MediaCategory = 'books' | 'movies' | 'games';
type MediaVariant = 'poster' | 'overlay' | 'row';
type Status = 'loved' | 'liked' | 'dropped' | 'queued';

interface MediaCardProps {
  title: string;
  creator: string;
  category: MediaCategory;
  status?: Status;
  year?: number;
  cover?: string;
  variant?: MediaVariant;
  onClick?: () => void;
}

const categoryLabels: Record<MediaCategory, string> = {
  books: 'Books',
  movies: 'Movies',
  games: 'Games',
};

const categoryTones: Record<MediaCategory, 'coral' | 'blue' | 'green'> = {
  books: 'coral',
  movies: 'blue',
  games: 'green',
};

export const MediaCard: React.FC<MediaCardProps> = ({
  title,
  creator,
  category,
  status,
  year,
  cover,
  variant = 'poster',
  onClick,
}) => {
  const classNameCard = `${styles.card} ${styles[variant]}`;

  const metadata = [year || '—'].filter(Boolean).join(' · ');

  if (variant === 'row') {
    return (
      <div className={classNameCard} onClick={onClick}>
        <div className={styles.rowContent}>
          <div className={styles.rowText}>
            <h4 className={styles.title}>{title}</h4>
            <p className={styles.creator}>{creator}</p>
          </div>
          <Badge tone={categoryTones[category]}>{categoryLabels[category]}</Badge>
          {status && <StatusTag status={status} />}
        </div>
      </div>
    );
  }

  return (
    <div className={classNameCard} onClick={onClick}>
      {cover ? (
        <div
          className={styles.cover}
          style={{ backgroundImage: `url(${cover})` }}
        />
      ) : (
        <div className={styles.placeholder}>
          <p>{categoryLabels[category]}</p>
        </div>
      )}

      {variant === 'overlay' && (
        <div className={styles.overlay}>
          <div className={styles.overlayContent}>
            <h4 className={styles.overlayTitle}>{title}</h4>
            <p className={styles.overlayCreator}>{creator}</p>
          </div>
        </div>
      )}

      {variant === 'poster' && (
        <div className={styles.meta}>
          <h4 className={styles.title}>{title}</h4>
          <p className={styles.creator}>{creator}</p>
          <div className={styles.footer}>
            <Badge tone={categoryTones[category]}>{categoryLabels[category]}</Badge>
            {status && <StatusTag status={status} />}
          </div>
        </div>
      )}
    </div>
  );
};
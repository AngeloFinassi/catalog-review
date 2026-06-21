import React from 'react';
import styles from './StatusTag.module.scss';

type Status = 'loved' | 'liked' | 'finished' | 'dropped' | 'queued' | 'hated';

interface StatusTagProps {
  status: Status;
}

const statusLabels: Record<Status, string> = {
  loved: 'Loved',
  liked: 'Liked',
  finished: 'Finished',
  dropped: 'Dropped',
  queued: 'Queued',
  hated: 'Hated'
};

const statusIcons: Record<Status, string> = {
  loved: '❤️',
  liked: '👍',
  finished: '✅',
  dropped: '⛔',
  queued: '⏳',
  hated: '👎'
};

export const StatusTag: React.FC<StatusTagProps> = ({ status }) => {
  const className = `${styles.tag} ${styles[status]}`;
  const icon = statusIcons[status];
  
  return (
    <span className={className}>
      <span className={styles.icon}>{icon}</span>
      {statusLabels[status]}
    </span>
  );
};
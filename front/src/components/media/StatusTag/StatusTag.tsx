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

export const StatusTag: React.FC<StatusTagProps> = ({ status }) => {
  const className = `${styles.tag} ${styles[status]}`;
  return <span className={className}>{statusLabels[status]}</span>;
};
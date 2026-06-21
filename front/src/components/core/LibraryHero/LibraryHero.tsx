import React from 'react';
import styles from './LibraryHero.module.scss';

interface LibraryHeroProps {
  itemCount: number;
}

export const LibraryHero: React.FC<LibraryHeroProps> = ({ itemCount }) => (
  <div className={styles.initialText}>
    <div className={styles.metadata}>YOUR LIBRARY • {itemCount} ITEMS</div>
    <header className={styles.hero}>
      <h1>Everything I've read, watched & played.</h1>
      <p>A quiet, well-kept record of the things worth remembering — and what I thought of each one.</p>
    </header>
  </div>
);

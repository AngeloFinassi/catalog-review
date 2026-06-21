import React from 'react';
import styles from './Badge.module.scss';

interface BadgeProps {
    children: React.ReactNode;
    tone?: 'coral' | 'blue' | 'green' | 'ink';
    variant?: 'filled' | 'outline';
}

export const Badge: React.FC<BadgeProps> = ({
    children,
    tone = 'ink',
    variant = 'filled',
}) => {
    const className = `${styles.badge} ${styles[tone]} ${styles[variant]}`;

    return (
        <span className={className}>
            {children}
        </span>
    );
};
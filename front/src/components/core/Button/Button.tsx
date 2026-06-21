import React from 'react';
import styles from './Button.module.scss';

interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    as?: 'button' | 'a';
    href?: string;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    onClick,
    variant = 'primary',
    size = 'md',
    disabled = false,
    as = 'button',
    href,
}) => {
    const className = `${styles.button} ${styles[variant]} ${styles[size]}`;

    if (as === 'a') {
        return (
            <a href={href} className={className}>
                {children}
            </a>
        );
    }

    return (
        <button 
            className={className} 
            onClick={onClick} 
            disabled={disabled}
        >
            {children}
        </button>
    );
};
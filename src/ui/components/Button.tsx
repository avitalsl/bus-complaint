import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'ghost';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: 'normal' | 'large';
  block?: boolean;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'normal',
  block = false,
  className,
  children,
  ...rest
}: Props) {
  const classes = [styles.button];
  if (variant === 'secondary') classes.push(styles.secondary);
  if (variant === 'ghost') classes.push(styles.ghost);
  if (size === 'large') classes.push(styles.large);
  if (block) classes.push(styles.block);
  if (className) classes.push(className);
  return (
    <button className={classes.join(' ')} {...rest}>
      {children}
    </button>
  );
}
